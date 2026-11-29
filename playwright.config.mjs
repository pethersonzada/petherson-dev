import { defineConfig } from "@playwright/test";
const browsers=process.env.PLAYWRIGHT_BROWSER?[process.env.PLAYWRIGHT_BROWSER]:["chromium","firefox","webkit"];
export default defineConfig({
 testDir:"./tests",workers:1,reporter:"list",
 projects:browsers.map(browserName=>({name:browserName,use:{browserName,...(browserName==="chromium"&&process.env.CHROMIUM_PATH?{launchOptions:{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox","--disable-gpu"]}}:{})}})),
 use:{baseURL:"http://127.0.0.1:3190",trace:"retain-on-failure"},
 webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3190",url:"http://127.0.0.1:3190",reuseExistingServer:false}
});
