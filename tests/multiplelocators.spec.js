import {test, expect} from '@playwright/test';

test('multiple locators', async ({page}) => {

   await page.goto('https://testautomationpractice.blogspot.com/#')
   await page.waitForLoadState('networkidle')
   await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/#')
   await expect(page).toHaveTitle('Automation Testing Practice')
   await page.getByPlaceholder('Enter Name').fill('kalaiarasan')
   await page.getByPlaceholder('Enter EMail').fill('kalaiarasan1409@gmail.com')
   await page.getByPlaceholder('Enter Phone').fill('1234567890')
   await page.locator('#textarea').fill('This is a test message')
   await page.locator('#male').check()
   await page.locator('#sunday').check()
   await page.locator('#wednesday').check()
   await page.locator('#saturday').check()
   await page.locator('#country').selectOption({label: 'India'})
   await page.locator('#colors').selectOption(['Red','Green'])
   await page.locator('#animals').selectOption(['Lion','Dog'])
  await page.waitForTimeout(5000)

   page.once('dialog', async dialog => {
       expect(dialog.type()).toBe('alert')
       expect(dialog.message()).toContain('I am an alert box!')
       await dialog.accept()
   })
    await page.locator('#alertBtn').click()
    

    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm')
      expect(dialog.message()).toContain('Press a button!')
      await dialog.accept()
    })
    await page.locator('#confirmBtn').click()
    

    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt')
      expect(dialog.message()).toContain('Please enter your name:')
      await dialog.accept('kalaiarasan')
})
    await page.locator('#promptBtn').click()
    
    await page.locator('.dropbtn').hover()
    await page.waitForTimeout(2000)

    await page.locator('#field1')
    await page.locator('#field2')
    await page.locator("//button[normalize-space()='Copy Text']").dblclick()
    await page.waitForTimeout(2000)


     const source = await page.locator('#draggable')
     const target = await page.locator('#droppable')
     await source.dragTo(target)

     await page.locator('#datepicker').fill('09/10/2026')
     await page.keyboard.press('Escape')
     await page.locator('#txtDate').click()
     await page.waitForTimeout(500)
     await page.getByRole('link', { name: '11' }).click()
    await expect(page.locator('#txtDate')).toHaveValue('11/09/2026')

     await page.locator('#start-date').click()
     await page.locator('#start-date').fill('2026-09-10')
     await page.locator('#end-date').click()
     await page.locator('#end-date').fill('2026-09-11')
     await page.waitForTimeout(2000)

     await page.locator('#singleFileInput').click()
     await page.locator('#singleFileInput').setInputFiles("E:\\New Microsoft Word Document.docx")

     await page.locator('#multipleFilesInput').click()
     await page.locator('#multipleFilesInput').setInputFiles("E:\\New Microsoft Word Document - Copy.docx")

     await page.getByPlaceholder('Select an item').click();
     await page.getByText('Item 3', { exact: true }).click();
     
     await page.getByRole('link', {name:'Apple'}).click()
     await page.goBack()
       await expect(page.locator('#displayValues')).toContainText('CPU load of Chrome process: ')
     await page.waitForTimeout(5000)
    });