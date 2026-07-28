import {test, expect} from '@playwright/test';

test('screenshot test', async ({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

   // await page.screenshot({path: 'screenshot.png'});

    //await page.locator('#displayed-text').screenshot({path: 'element.png'})

    //await page.screenshot({'path':'fullpage_screenshot.png', fullpage: true});
});
    
test.only('visual regression test;', async ({page}) => {

   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

   expect(await page.screenshot()).toHaveScreenshot('landingpage.png');

   
});





    


    