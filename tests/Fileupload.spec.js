import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');
  await page.locator('span').nth(2).click();
  await page.getByRole('combobox').selectOption('teach');
  await page.getByRole('button', { name: 'Sign In' }).click();
});






    


    




