import {defineConfig} from '@playwright/test';
const port=Number(process.env.PORT??4387);
const url=`http://127.0.0.1:${port}`;
export default defineConfig({
 testDir:'./tests', workers:1, reporter:'list', use:{
  baseURL:url, browserName:'chromium',
  launchOptions:process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:undefined
 },webServer:{command:`npm run start -- --hostname 127.0.0.1 --port ${port}`,url,reuseExistingServer:false,timeout:40_000}
});
