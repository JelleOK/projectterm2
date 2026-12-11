import { expect, test } from '@playwright/test';

test('teacher publishes a version, answers privately, then publishes a separate class clarification', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/questions and responses are stored in this browser only/i)).toBeVisible();
  await page.getByRole('button', { name: /Explore teacher demo/ }).click();
  await expect(page.getByRole('heading', { name: 'Teacher workspace' })).toBeVisible();
  await page.getByRole('button', { name: /Publish new version/ }).click();
  await expect(page.locator('.notice[role="status"]')).toContainText('Beleidsversie 1 gepubliceerd');

  await page.getByRole('button', { name: 'Student', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Academic writing task' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Substantive AI-generated writing' })).toBeVisible();
  await page.screenshot({ path: 'artifacts/sprint-02/student-policy.png', fullPage: true, style: 'nextjs-portal { display: none !important; }' });
  await page.getByLabel('Related policy rule (optional)').selectOption('rule-translation');
  await page.getByLabel('Your question').fill('Can I use AI to translate the introduction that I wrote myself?');
  await page.getByRole('button', { name: /Send question to lecturer/ }).click();
  await expect(page.locator('.notice[role="status"]')).toContainText('gedeelde browseropslag');
  await expect(page.getByText('Awaiting response', { exact: true }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Teacher', exact: true }).click();
  await page.getByRole('tab', { name: /Communication Hub/ }).click();
  const question = page.getByRole('button', { name: /Can I use AI to translate the introduction/ });
  await expect(question).toBeVisible();
  await question.click();
  await expect(page.getByText(/APPLICABLE POLICY CONTEXT · VERSION 1/)).toBeVisible();
  await page.screenshot({ path: 'artifacts/sprint-02/teacher-communication-hub.png', fullPage: true, style: 'nextjs-portal { display: none !important; }' });
  await page.getByLabel('Private response to this student').fill('Please ask me before using AI translation for this assignment.');
  await page.getByRole('button', { name: 'Send private response' }).click();
  await expect(page.locator('.notice[role="status"]')).toContainText('Private demo response added');

  await page.getByLabel('Review and edit clarification').fill('For this assignment, ask the lecturer before using AI to translate your own writing.');
  await page.getByRole('button', { name: 'Save private draft' }).click();
  await expect(page.locator('.notice[role="status"]')).toContainText('saved as a private teacher draft');
  await page.getByLabel(/I reviewed this text and removed names/).check();
  await page.getByRole('button', { name: 'Publish to class' }).click();
  await expect(page.locator('.notice[role="status"]')).toContainText('Anonymised class clarification published');

  await page.getByRole('button', { name: 'Student', exact: true }).click();
  await expect(page.getByText('Please ask me before using AI translation for this assignment.')).toBeVisible();
  await expect(page.getByText('For this assignment, ask the lecturer before using AI to translate your own writing.')).toBeVisible();
  await expect(page.getByText(/policy version 1/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Teacher', exact: true }).click();
  await page.getByRole('tab', { name: 'Assignment & policy' }).click();
  await page.getByLabel('Translation permission').selectOption('Allowed with conditions');
  await page.getByRole('button', { name: /Publish new version/ }).click();
  await expect(page.getByText('Policy version 2')).toBeVisible();
  await page.getByRole('button', { name: 'Student', exact: true }).click();
  await expect(page.getByText(/Policy v2 · published/)).toBeVisible();
  await expect(page.getByText('For this assignment, ask the lecturer before using AI to translate your own writing.')).toBeVisible();
  await expect(page.getByText('For an earlier policy version')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: /Explore student demo/ }).click();
  await expect(page.getByText('Please ask me before using AI translation for this assignment.')).toBeVisible();
  await expect(page.getByText('For this assignment, ask the lecturer before using AI to translate your own writing.')).toBeVisible();
});

test('student cannot ask the simulated teacher before a policy is published', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: /Explore student demo/ }).click();
  await expect(page.getByRole('heading', { name: 'No published assignment policy yet' })).toBeVisible();
});
