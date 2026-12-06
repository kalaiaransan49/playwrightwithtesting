import {test, expect} from '@playwright/test'

test('frames', async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.waitForTimeout(2000)
    const frame1 = await page.frameLocator('//frame[@src="frame_1.html"]');
    await frame1.locator('//input[@name="mytext1"]').fill('Hello')
    await page.waitForTimeout(2000)

    const frame2 = await page.frameLocator('//frame[@src="frame_2.html"]');
    await frame2.locator('//input[@name="mytext2"]').fill('Hello')
    await page.waitForTimeout(2000)

    const frames= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
    await frames.locator('//input[@name="mytext3"]').fill('Welcom to InnerFrame')
    await page.waitForTimeout(4000)
    
    const form= await frames.frameLocator('iframe[src*="docs.google.com/forms"]');
    const val = await form.getByRole('radio',{name:'I am a human'});
    await val.check();
    await expect(val).toBeChecked();
    const box = await form.getByRole('checkbox',{name: 'Web Testing'})
    await box.check();
    await page.waitForTimeout(2000)
    const bt = await form.getByRole('button',{name:'Next'})
    await bt.click();
    await page.waitForTimeout(3000)
    await form.locator('//input[@type="text"]').fill('Welcome to the Playwright Automation')
    await form.locator('textarea.KHxj8b.tL9Q4c').fill('I involved part of Automation');
    await page.waitForTimeout(3000)
    await form.getByRole('button',{name:'Submit'}).click()
    await page.waitForTimeout(3000);
})
