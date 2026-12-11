-- Sprint 02: questions, private teacher responses and separately published class clarifications.
-- Review and apply only to an isolated Supabase development project. Never apply blindly to production.

alter table public.ai_policies add column assignment_snapshot jsonb not null default '{}'::jsonb;
alter table public.assignments add column draft_policy_id uuid references public.ai_policies(id) on delete set null;
alter table public.ai_policies add constraint ai_policies_id_assignment_unique unique (id, assignment_id);
alter table public.ai_policy_rules add constraint ai_policy_rules_policy_id_unique unique (policy_id, id);
alter table public.ai_policy_rules add column rule_identifier text;
update public.ai_policy_rules set rule_identifier = id::text where rule_identifier is null;
alter table public.ai_policy_rules alter column rule_identifier set not null;
alter table public.ai_policy_rules add constraint ai_policy_rules_stable_identifier unique (policy_id, rule_identifier);

create table public.student_questions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete restrict,
  policy_id uuid not null,
  policy_rule_id uuid,
  content text not null check (length(trim(content)) between 10 and 2000),
  status text not null default 'awaiting_response' check (status in ('awaiting_response','answered')),
  created_at timestamptz not null default now(),
  constraint student_questions_policy_assignment_fk foreign key (policy_id, assignment_id) references public.ai_policies(id, assignment_id) on delete restrict,
  constraint student_questions_rule_policy_fk foreign key (policy_id, policy_rule_id) references public.ai_policy_rules(policy_id, id) on delete restrict,
  constraint student_questions_id_assignment_unique unique (id, assignment_id)
);

create table public.teacher_responses (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.student_questions(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  content text not null check (length(trim(content)) between 3 and 4000),
  created_at timestamptz not null default now()
);

create table public.class_clarifications (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  policy_id uuid not null,
  policy_rule_id uuid,
  source_question_id uuid not null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  content text not null check (length(trim(content)) between 10 and 2000),
  publication_status text not null default 'draft' check (publication_status in ('draft','published')),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  constraint class_clarifications_policy_assignment_fk foreign key (policy_id, assignment_id) references public.ai_policies(id, assignment_id) on delete restrict,
  constraint class_clarifications_rule_policy_fk foreign key (policy_id, policy_rule_id) references public.ai_policy_rules(policy_id, id) on delete restrict,
  constraint class_clarifications_question_assignment_fk foreign key (source_question_id, assignment_id) references public.student_questions(id, assignment_id) on delete restrict,
  constraint class_clarifications_publish_time_check check ((publication_status='draft' and published_at is null) or (publication_status='published' and published_at is not null))
);

create index student_questions_student_status_idx on public.student_questions(student_id,status,created_at desc);
create index student_questions_assignment_status_idx on public.student_questions(assignment_id,status,created_at desc);
create index teacher_responses_question_created_idx on public.teacher_responses(question_id,created_at);
create index class_clarifications_assignment_status_idx on public.class_clarifications(assignment_id,publication_status,published_at desc);

create or replace function public.si_question_assignment(p_question_id uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select q.assignment_id from public.student_questions q where q.id=p_question_id;
$$;

create or replace function public.si_protect_published_policy() returns trigger
language plpgsql set search_path = public as $$
begin
  if old.publication_status='published' then
    raise exception 'Published policy versions are immutable; create a new version.';
  end if;
  return new;
end;
$$;
create trigger ai_policies_immutable_published before update or delete on public.ai_policies
  for each row execute function public.si_protect_published_policy();

create or replace function public.si_protect_published_policy_rule() returns trigger
language plpgsql set search_path = public as $$
begin
  if exists (select 1 from public.ai_policies p where p.id=coalesce(old.policy_id,new.policy_id) and p.publication_status='published') then
    raise exception 'Rules of a published policy version are immutable; create a new policy version.';
  end if;
  return case when tg_op='DELETE' then old else new end;
end;
$$;
create trigger ai_policy_rules_immutable_published before insert or update or delete on public.ai_policy_rules
  for each row execute function public.si_protect_published_policy_rule();

create or replace function public.si_sync_question_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.student_questions set status='answered' where id=new.question_id;
  return new;
end;
$$;
create trigger teacher_response_marks_answered after insert on public.teacher_responses
  for each row execute function public.si_sync_question_status();

create or replace function public.si_protect_published_clarification() returns trigger
language plpgsql set search_path = public as $$
begin
  if tg_op='DELETE' and old.publication_status='published' then
    raise exception 'Published clarifications are retained for traceability.';
  end if;
  if tg_op='UPDATE' and old.publication_status='published' then
    raise exception 'Published clarifications are immutable. Publish a new clarification instead.';
  end if;
  return case when tg_op='DELETE' then old else new end;
end;
$$;
create trigger class_clarifications_immutable_published before update or delete on public.class_clarifications
  for each row execute function public.si_protect_published_clarification();

alter table public.student_questions enable row level security;
alter table public.teacher_responses enable row level security;
alter table public.class_clarifications enable row level security;

create policy "student inserts own enrolled assignment question" on public.student_questions for insert to authenticated
  with check (student_id=auth.uid() and not public.si_is_teacher() and public.si_is_enrolled(public.si_assignment_course(assignment_id)) and exists (select 1 from public.assignments a where a.id=assignment_id and a.publication_status='published') and exists (select 1 from public.ai_policies p where p.id=policy_id and p.publication_status='published'));
create policy "student reads own question or course teacher reads question" on public.student_questions for select to authenticated
  using (student_id=auth.uid() or (public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(assignment_id))));
-- No end-user update/delete policy: submitted questions are retained as immutable question records.

create policy "student reads own responses or course teacher reads responses" on public.teacher_responses for select to authenticated
  using (exists (select 1 from public.student_questions q where q.id=question_id and (q.student_id=auth.uid() or (public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(q.assignment_id))))));
create policy "authorised course teacher responds" on public.teacher_responses for insert to authenticated
  with check (teacher_id=auth.uid() and public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(public.si_question_assignment(question_id))));
-- There are deliberately no student insert/update/delete policies for teacher responses.

create policy "teacher manages own course clarification drafts" on public.class_clarifications for all to authenticated
  using (created_by=auth.uid() and public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(assignment_id)) and publication_status='draft')
  with check (created_by=auth.uid() and public.si_is_teacher() and public.si_teaches_course(public.si_assignment_course(assignment_id)));
create policy "enrolled students read published class clarifications" on public.class_clarifications for select to authenticated
  using (publication_status='published' and public.si_is_enrolled(public.si_assignment_course(assignment_id)) and exists (select 1 from public.assignments a where a.id=assignment_id and a.publication_status='published'));

revoke all on public.student_questions, public.teacher_responses, public.class_clarifications from anon;
grant select, insert on public.student_questions to authenticated;
grant select, insert on public.teacher_responses to authenticated;
grant select, insert, update, delete on public.class_clarifications to authenticated;
