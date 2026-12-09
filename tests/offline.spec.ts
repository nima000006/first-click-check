import {test,expect} from '@playwright/test';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

test('standalone simulator runs offline and both modes fit a phone viewport',async({page,context})=>{
 await context.setOffline(true);
 await page.setViewportSize({width:320,height:740});
 await page.goto(pathToFileURL(resolve('preview/first-click-check.html')).href);
 const submit=page.getByRole('button',{name:'Send request'});
 const finish=page.getByRole('button',{name:'Finish loading JS'});
 await submit.click();
 await expect(page.getByText('Click dispatched. No handler yet; nothing was submitted.')).toBeVisible();
 await expect(page.getByText('No requests received.',{exact:true})).toBeVisible();
 await finish.click();
 await expect(submit).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.getByText('Requests received: 1')).toBeVisible();
 await page.getByRole('button',{name:'02 / Guarded'}).click();
 await expect(submit).toBeDisabled();
 await finish.click();
 await expect(submit).toBeEnabled();
 await submit.click();
 await expect(page.getByText('Requests received: 1')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await page.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(submit).toBeDisabled();
 await expect(page.getByText('No requests received.',{exact:true})).toBeVisible();
});
