import {test, expect} from '@playwright/test';

test('flipkart login', async ({page})=>
{
   await page.goto('https://testautomationpractice.blogspot.com/');
   await page.getByPlaceholder('Enter Name').fill('kalaiarasan');
   await page.getByPlaceholder('Enter EMail').fill('kalaiarasan1409@gmail.com');
   await page.getByPlaceholder('Enter Phone').fill('8870879630');
   await page.locator('#textarea').type('I am from Australia and i am living in sydney');
   await page.locator('#male').click();
   await page.locator("input[value='sunday']").click();
   await page.locator("input[value='monday']").click();
   await page.locator('#country').selectOption('India');
   await page.locator('#colors').selectOption('White');
   await page.locator('#animals').selectOption('Lion');
   await page.locator('#datepicker').fill('18/08/2026');
   await page.locator('#txtDate').click();
   await page.getByRole('link', {name :'18'}).click();
   await page.getByPlaceholder('Start Date').fill('2026-08-18');
   await page.getByPlaceholder('End Date').fill('2026-08-18');
   await page.locator('.submit-btn').click();
   await page.waitForTimeout(5000);



});

 