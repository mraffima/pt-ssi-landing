const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({headless: true});
  const page = await browser.newPage();
  const viewports = [
    {width: 375, height: 667, name: 'mobile'},
    {width: 768, height: 1024, name: 'tablet'},
    {width: 1280, height: 720, name: 'desktop'},
  ];
  for(const vp of viewports){
    await page.setViewportSize({width: vp.width, height: vp.height});
    await page.goto('http://localhost:4323/', {waitUntil: 'networkidle'});
    await page.screenshot({path: `dist/screenshot-${vp.name}.png`, fullPage: true});
    console.log('Screenshot:', vp.name);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});