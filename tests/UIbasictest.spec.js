import { test, expect } from '@playwright/test';

test('UIbascictest', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('#name').fill('Jayapandiyan')

    await page.pause();
    await page.locator('#email').fill('jayapandiyan4034@gmail.com')
    await page.locator('#phone').fill('9597164860')



    
    await page.waitForTimeout(5000)
});
