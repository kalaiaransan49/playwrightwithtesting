import {test, expect} from '@playwright/test';

test('practice test', async({page})=>{

await page.goto('https://demoqa.com/automation-practice-form');

await page.getByPlaceholder('First Name').fill('Jayapandiyan');

await page.getByPlaceholder('Last Name').fill('K');

await page.getByPlaceholder('name@example.com').fill('jayapandiyan4034@gmail.com');

await page.locator('#gender-radio-1').click();

await page.getByPlaceholder('Mobile Number').fill('9597164870');

await page.locator('#dateOfBirthInput').fill('16 Jun 1994');

await page.locator('#subjectsInput').fill('English');
await page.keyboard.press('Enter');

await page.getByRole('checkbox', { name: 'Sports' }).check();
await page.waitForTimeout(5000);

await page.locator('#uploadPicture').setInputFiles(
  'C:\\Users\\jayap\\OneDrive\\Documents\\Playwright Framework.docx'
);
await page.getByRole('textbox', { name: 'Current Address' }).fill('no 17 amman kovil street');

await page.locator('#state').click();
await page.getByText('NCR').click();

await page.locator('#city').click();
await page.getByText('Delhi').click();

await page.getByRole('button', { name: 'Submit' }).click();



});


