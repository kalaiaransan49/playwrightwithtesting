import {test, exepect} from '@playwright/test';

test('clientlogin app', async ({page})=>
{
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.getByPlaceholder('email@example.com').fill('kalaiarasan1409@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('Kalaidhoni@123');
    await page.getByRole('button', {name: 'Login'}).click();
    //await page.getByRole('link', {name: 'Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire'}).click();
    await page.waitForLoadState('networkidle');
    const cardText = await page.locator('.card-body b').allTextContents();
    console.log(cardText);
    const card =  await page.locator('.card-body b').nth(1).textContent();
    console.log(card);
    await page.getByRole('button', {name: 'View'}).nth(1).click();
    await page.getByRole('link', {name: 'Continue Shopping'}).click();
    await page.getByRole('button', {name: 'Add To Cart'}).nth(1).click();
    await page.getByRole('button', {name: 'Cart'}).first().click();
    await page.getByRole('button',{name: 'Checkout'}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    await page.waitForTimeout(5000);

    
    
    })