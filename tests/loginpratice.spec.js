import {test, expect} from '@playwright/test';

test('pratice test', async ({page})=> 
{
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.getByRole('radio', {name: 'Admin'}).check();
  await page.locator('select.form-control').selectOption('Teacher');
  await page.locator('#terms').check();
  await page.locator('#signInBtn').click();
  await page.locator('h4.card-title').first().waitFor();
  const title = await page.locator('h4.card-title').allTextContents();
  console.log(title);
  const text = await page.getByText('iphone X').textContent();
  console.log(text);
  const desc = await expect(page.getByText('Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.').first()).toBeVisible();
  console.log(desc);
  await page.getByRole('link',{name: 'iphone X'}).click();
  // Use placeholder or label
  // Target the input within the form (not the two-way binding example)
await page.locator('form input[name="name"]').fill('Kalaiarasan');
await page.locator('form input[name="email"]').fill('kalaiarasan1409@gmail.com');
await page.getByPlaceholder('Password').fill('Kalai@123');
  await page.locator('#exampleCheck1').check();
  await page.getByRole('combobox', {name: 'Gender'}).selectOption('Male');
  await page.getByRole('radio', {name: 'Employed'}).check();  
  await page.locator('[name="bday"]').type('21-08-2026');
  await page.getByRole('button', {name: 'submit'}).click();
  await page.waitForTimeout(5000);


})