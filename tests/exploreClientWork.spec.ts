import { test, expect } from '@playwright/test';

test('Explore Our Client Work', async ({ page }) => {
  // Navigate to the website
  await page.goto('https://www.epam.com/');

  // Click on 'Services' in the header menu
  await page.click('text=Services');

  // Click the 'Explore Our Client Work' link
  await page.click('text=Explore Our Client Work');

  // Verify that the 'Client Work' text is visible on the page
  const isVisible = await page.isVisible('text=Client Work');
  expect(isVisible).toBeTruthy();
});