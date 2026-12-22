import { expect, test } from '@playwright/test';

test('homepage displays the app title and form controls', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');

  await expect(page).toHaveTitle('TDD Frontend Example');
  await expect(page.getByRole('textbox', { name: 'Image Title' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Image URL' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit Form' })).toBeEnabled();
});

test('adds an article when the form is submitted with valid data', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');

  const articles = page.getByRole('article');
  const initialCount = await articles.count();
  const title = 'Playwright sample image';
  const imageUrl = 'https://example.com/playwright.png';

  await page.getByRole('textbox', { name: 'Image Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Image URL' }).fill(imageUrl);
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(articles).toHaveCount(initialCount + 1);
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await expect(page.getByRole('img', { name: `Image of an ${title}` })).toHaveAttribute('src', imageUrl);
});

test('shows validation messages when required fields are empty', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');

  const articles = page.getByRole('article');
  const initialCount = await articles.count();

  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByText('Please type a title for the image.', { exact: true })).toBeVisible();
  await expect(page.getByText('Please type a valid URL', { exact: true })).toBeVisible();
  await expect(articles).toHaveCount(initialCount);
});

test('rejects an invalid image URL', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');

  const articles = page.getByRole('article');
  const initialCount = await articles.count();

  await page.getByRole('textbox', { name: 'Image Title' }).fill('Invalid URL case');
  await page.getByRole('textbox', { name: 'Image URL' }).fill('not-a-valid-url');
  await page.getByRole('button', { name: 'Submit Form' }).click();

  await expect(page.getByText('Please type a valid URL', { exact: true })).toBeVisible();
  await expect(page.getByText('Please type a title for the image.', { exact: true })).not.toBeVisible();
  await expect(articles).toHaveCount(initialCount);
});
