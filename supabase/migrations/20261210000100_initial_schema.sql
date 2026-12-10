-- Sprint 01 shared Supabase schema. Apply only to a dedicated development project first.
create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student','teacher')),
  created_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 160),
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table public.course_memberships (
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  membership_role text not null default 'student' check (membership_role = 'student'),
  created_at timestamptz not null default now(),
  primary key (course_id,user_id)
);

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  title text not null check (length(trim(title)) between 4 and 120),
  description text not null,
  learning_objectives text[] not null default '{}',
  deadline date not null,
  publication_status text not null default 'draft' check (publication_status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  check ((publication_status = 'draft' and published_at is null) or (publication_status = 'published' and published_at is not null))
);

create table public.ai_policies (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  version integer not null check (version > 0),
  publication_status text not null default 'draft' check (publication_status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (assignment_id,version),
  check ((publication_status = 'draft' and published_at is null) or (publication_status = 'published' and published_at is not null))
);

create table public.ai_policy_rules (
  id uuid primary key default gen_random_uuid(),
  policy_id uuid not null references public.ai_policies(id) on delete cascade,
  activity text not null check (length(trim(activity)) >= 2),
  permission_category text not null check (permission_category in ('Allowed','Allowed with conditions','Prohibited','Ask teacher first')) ,
  explanation text not null check (length(trim(explanation)) >= 4),
  conditions text not null default '',
  created_at timestamptz not null default now()
);

create index courses_teacher_idx on public.courses(teacher_id);
create index memberships_user_idx on public.course_memberships(user_id,course_id);
create index assignments_course_status_idx on public.assignments(course_id,publication_status);
create index policies_assignment_version_idx on public.ai_policies(assignment_id,version desc);
create index policy_rules_policy_idx on public.ai_policy_rules(policy_id);

create or replace function public.si_is_teacher() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher');
$$;
create or replace function public.si_teaches_course(p_course_id uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.courses c where c.id = p_course_id and c.teacher_id = auth.uid());
$$;
create or replace function public.si_is_enrolled(p_course_id uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.course_memberships m where m.course_id = p_course_id and m.user_id = auth.uid());
$$;
create or replace function public.si_assignment_course(p_assignment_id uuid) returns uuid language sql stable security definer set search_path = public as $$
  select a.course_id from public.assignments a where a.id = p_assignment_id;
$$;
create or replace function public.si_policy_assignment(p_policy_id uuid) returns uuid language sql stable security definer set search_path = public as $$
  select p.assignment_id from public.ai_policies p where p.id = p_policy_id;
$$;

create or replace function public.si_new_profile() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role) values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), 'student');
  return new;
end;
$$;
create trigger si_auth_user_profile after insert on auth.users for each row execute procedure public.si_new_profile();

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_memberships enable row level security;
alter table public.assignments enable row level security;
alter table public.ai_policies enable row level security;
alter table public.ai_policy_rules enable row level security;

create policy "profile owner reads own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "profile owner updates own name only" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "course teacher or enrolled student reads course" on public.courses for select to authenticated using (teacher_id = auth.uid() or public.si_is_enrolled(id));
create policy "teacher creates own course" on public.courses for insert to authenticated with check (teacher_id = auth.uid() and public.si_is_teacher());
create policy "teacher updates own course" on public.courses for update to authenticated using (teacher_id = auth.uid() and public.si_is_teacher()) with check (teacher_id = auth.uid() and public.si_is_teacher());
create policy "teacher deletes own course" on public.courses for delete to authenticated using (teacher_id = auth.uid() and public.si_is_teacher());
create policy "student or course teacher reads membership" on public.course_memberships for select to authenticated using (user_id = auth.uid() or public.si_teaches_course(course_id));
create policy "teacher manages memberships" on public.course_memberships for all to authenticated using (public.si_teaches_course(course_id) and public.si_is_teacher()) with check (public.si_teaches_course(course_id) and public.si_is_teacher());
create policy "teacher manages own assignments" on public.assignments for all to authenticated using (teacher_id = auth.uid() and public.si_is_teacher() and public.si_teaches_course(course_id)) with check (teacher_id = auth.uid() and public.si_is_teacher() and public.si_teaches_course(course_id));
create policy "enrolled student reads published assignments" on public.assignments for select to authenticated using (publication_status = 'published' and public.si_is_enrolled(course_id));
create policy "teacher manages policies" on public.ai_policies for all to authenticated using (teacher_id = auth.uid() and public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(assignment_id))) with check (teacher_id = auth.uid() and public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(assignment_id)));
create policy "student reads published assignment policies" on public.ai_policies for select to authenticated using (publication_status = 'published' and exists (select 1 from public.assignments a where a.id = assignment_id and a.publication_status = 'published' and public.si_is_enrolled(a.course_id)));
create policy "teacher manages policy rules" on public.ai_policy_rules for all to authenticated using (public.si_teaches_course(public.si_assignment_course(public.si_policy_assignment(policy_id))) and public.si_is_teacher()) with check (public.si_teaches_course(public.si_assignment_course(public.si_policy_assignment(policy_id))) and public.si_is_teacher());
create policy "student reads rules of published policies" on public.ai_policy_rules for select to authenticated using (exists (select 1 from public.ai_policies p join public.assignments a on a.id = p.assignment_id where p.id = policy_id and p.publication_status = 'published' and a.publication_status = 'published' and public.si_is_enrolled(a.course_id)));

revoke all on public.profiles, public.courses, public.course_memberships, public.assignments, public.ai_policies, public.ai_policy_rules from anon;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.courses, public.course_memberships, public.assignments, public.ai_policies, public.ai_policy_rules to authenticated;
