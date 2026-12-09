import {expect,test,type Page} from '@playwright/test';

async function gateAppScripts(page:Page,path:string){
 let release!:()=>void;
 const waiting=new Promise<void>(resolve=>{release=resolve});
 let seen=0;
 await page.route('**/_next/static/**/*.js*',async route=>{
  if(route.request().resourceType()!=='script'){return route.continue()}
  seen++;
  await waiting;
  await route.continue();
 });
 // Observe actual native events, without looking at React internals.
 await page.addInitScript(()=>{
  document.addEventListener('click',event=>{
   if(event.target instanceof HTMLButtonElement && event.target.textContent==='Send request'){
    const root=document.documentElement;
    root.dataset.nativeClicks=String(Number(root.dataset.nativeClicks??0)+1);
   }
  },true)
 });
 try{
  await page.goto(path,{waitUntil:'commit'});
  await expect.poll(()=>seen).toBeGreaterThan(0);
  await expect(page.getByTestId('readiness')).toHaveText('Loading JavaScript');
  return release;
 }catch(error){release();throw error}
}

test('brittle: a real pre-hydration click does not produce a request',async({page})=>{
 const release=await gateAppScripts(page,'/brittle');
 try {
  const button=page.getByRole('button',{name:'Send request'});
  await expect(button).toBeEnabled();
  await button.click();
  await expect(page.locator('html')).toHaveAttribute('data-native-clicks','1');
  await expect(page.getByRole('status')).toHaveText('No requests received.');
 } finally {release()}
 await expect(page.getByTestId('readiness')).toHaveText('Interactive');
 await expect(page.getByRole('status')).toHaveText('No requests received.');
 await page.getByRole('button',{name:'Send request'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-native-clicks','2');
 await expect(page.getByRole('status')).toHaveText('Requests received: 1');
});

test('guarded: a pre-hydration press is blocked; the first enabled click succeeds',async({page})=>{
 const release=await gateAppScripts(page,'/guarded');
 const button=page.getByRole('button',{name:'Send request'});
 try {
  await expect(button).toBeDisabled();
  const box=await button.boundingBox();
  if(!box) throw Error('Expected visible button while gated');
  await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
  await expect(page.locator('html')).not.toHaveAttribute('data-native-clicks',/./);
  await expect(page.getByRole('status')).toHaveText('No requests received.');
 }finally{release()}
 await expect(page.getByTestId('readiness')).toHaveText('Interactive');
 await expect(button).toBeEnabled();
 await button.click();
 await expect(page.locator('html')).toHaveAttribute('data-native-clicks','1');
 await expect(page.getByRole('status')).toHaveText('Requests received: 1');
});

test('mobile: both modes fit a 320px viewport',async({page})=>{
 await page.setViewportSize({width:320,height:740});
 for(const path of ['/brittle','/guarded']){
  await page.goto(path);
  await expect(page.getByTestId('readiness')).toHaveText('Interactive');
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 }
});
