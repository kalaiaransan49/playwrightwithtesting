import { test, expect } from '@playwright/test';

test('Open multiple tabs', async ({ browser }) => {

    const context = await browser.newContext();

    // First tab
    const page1 = await context.newPage();
    await page1.goto('https://www.google.com');
    await expect(page1).toHaveURL(/google.com/);

    // Second tab
    const page2 = await context.newPage();
    await page2.goto('https://www.facebook.com');
    await expect(page2).toHaveURL(/facebook.com/);

    // Third tab
    const page3 = await context.newPage();
    await page3.goto('https://www.youtube.com');
    await expect(page3).toHaveURL(/youtube.com/);

    // Verify total tabs opened
    const allPages = context.pages();
    console.log('Total tabs open:', allPages.length);
    expect(allPages.length).toBe(3);

    // Clean up - close all pages
    await page1.close();
    await page2.close();
    await page3.close();

    // Close the context
    await context.close();
});