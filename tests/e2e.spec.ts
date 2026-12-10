import { expect, test } from '@playwright/test';

test('lecturer publishes assignment rules that the student can read', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Clear AI rules.' })).toBeVisible();
  await page.getByRole('button', { name: /Explore teacher demo/ }).click();
  await expect(page.getByRole('heading', { name: 'Teacher workspace' })).toBeVisible();
  await page.getByRole('button', { name: /Publish assignment/ }).click();
  await expect(page.getByRole('status')).toContainText('Assignment and policy published');
  await page.getByRole('button', { name: 'Student', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Student portal' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Academic writing task' })).toBeVisible();
  await expect(page.getByText('Substantive AI-generated writing')).toBeVisible();
  await expect(page.getByText('Prohibited', { exact: true }).last()).toBeVisible();
});

test('student sees an empty state before any policy is published', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: /Explore student demo/ }).click();
  await expect(page.getByRole('heading', { name: 'No published assignment yet' })).toBeVisible();
});
