import { expect, test } from '@playwright/test';

const pages = ['index', 'posts', 'details', 'categories', 'users', 'profile', 'settings', 'login'];

for (const name of pages) {
  test(`${name}: loads cleanly, is labelled and fits a phone`, async ({ page, baseURL }) => {
    const problems = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
    page.on('request', (request) => {
      const url = request.url();
      if (!url.startsWith(baseURL) && !url.startsWith('data:')) problems.push(`external request ${url}`);
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${name}.html`);

    await expect(page.locator('#year')).toHaveText(String(new Date().getFullYear()));

    const unlabelled = await page.$$eval('input:not([type=submit]):not(.ql-container input), select:not(.ql-toolbar select), textarea', (fields) =>
      fields.filter((f) => !f.labels?.length && !f.getAttribute('aria-label')).map((f) => f.outerHTML),
    );
    expect(unlabelled).toEqual([]);

    const blankIcons = await page.$$eval('i[class*="fa-"]', (icons) =>
      icons.filter((i) => ['none', 'normal'].includes(getComputedStyle(i, '::before').content)).map((i) => i.className),
    );
    expect(blankIcons).toEqual([]);

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    for (const href of await page.$$eval('a[href$=".html"]', (links) => links.map((a) => a.getAttribute('href')))) {
      expect(pages).toContain(href.replace(/^\/|\.html$/g, ''));
    }
    expect(problems).toEqual([]);
  });
}

test('the Add Post dialog opens, has an editor and closes', async ({ page }) => {
  await page.goto('/index.html');
  await page.getByRole('button', { name: 'Add Post' }).click();
  const dialog = page.locator('#addPostModal');
  await expect(dialog).toBeVisible();
  const editor = dialog.getByRole('textbox', { name: 'Body' });
  await editor.fill('Hello');
  await expect(editor).toHaveText('Hello');
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toBeHidden();
});

test('the user menu and the phone menu open', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html');
  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await page.getByRole('button', { name: /Welcome/ }).click();
  await page.getByRole('link', { name: 'Profile' }).click();
  await expect(page).toHaveURL(/profile/);
});

test('login leads to the dashboard', async ({ page }) => {
  await page.goto('/login.html');
  await page.getByLabel('Email').fill('someone@example.com');
  await page.getByLabel('Password').fill('not-a-real-password');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Dashboard');
});
