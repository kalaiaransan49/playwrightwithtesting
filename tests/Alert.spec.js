import { test, expect } from "@playwright/test";

test.skip('Alert with ok', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling alert handling

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain("I am an alert box!")
        await dialog.accept();
     })
     await page.click("//button[@id='alertBtn']");

     await page.waitForTimeout(5000);
    });
     test.skip('Confirm Alert dialog with ok and Cancel', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling alert handling

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain("Press a button!")
        //await dialog.accept();
        await dialog.dismiss();
     })
     await page.click("//button[@id='confirmBtn']");

     await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");

     await page.waitForTimeout(5000);
    });
      test('prompt dialog', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling alert handling

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain("Please enter your name:")
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('Jayapandiyan');
        //await dialog.dismiss();
     })
     await page.click("//button[@id='promptBtn']");

     await expect(page.locator("//p[@id='demo']")).toHaveText("Hello Jayapandiyan! How are you today?");

     await page.waitForTimeout(5000);
    
});
