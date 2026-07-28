import { test, expect } from '@playwright/test';

test('frames', async({page})=> {

    await page.goto("https://conduit.bondaracademy.com/")

    await page.getByRole('Link',{name: 'Sign in'}).click();
    await page.getByPlaceholder('Username').fill('testuser');
    await page.getByPlaceholder('Email').fill('jayapandiyan4034@gmail.com')
    await page.getByPlaceholder('Password').fill('testpassword');
    await page.getByRole('button', { name: 'Sign in' }).click();

    







});


