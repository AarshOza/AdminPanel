import { test } from '@playwright/test';

// SCREENSHOTS=1 npm test refreshes the pictures in docs/.
test.skip(process.env.SCREENSHOTS !== '1', 'screenshots only on request');

test('screenshots', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  for (const name of ['index', 'posts', 'details', 'profile', 'login']) {
    await page.goto(`/${name}.html`);
    await page.screenshot({ path: `docs/${name}.png`, fullPage: true });
  }
  await page.goto('/index.html');
  await page.getByRole('button', { name: 'Add Post' }).click();
  await page.locator('#addPostModal.show').waitFor();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'docs/add-post.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html');
  await page.screenshot({ path: 'docs/phone.png' });
});
