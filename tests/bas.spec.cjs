const {test,expect}=require('@playwright/test');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
test.beforeEach(async({page})=>{await page.goto(pathToFileURL(path.resolve('bas.html')).href);});
test('all ten languages and pre-video behavior editing',async({page})=>{
  const select=page.locator('#languageSelect');
  await expect(select.locator('option')).toHaveCount(10);
  for(const lang of ['jp','en','fr','it','es','de','pt','zh-CN','zh-TW','ko']){
    await select.selectOption(lang);
    await expect(page.locator('html')).toHaveAttribute('lang',lang==='jp'?'ja':lang);
    await expect(page.locator('#btnLoadVideo')).not.toBeEmpty();
  }
  await page.locator('#behaviorName').fill('Looking');
  await page.locator('#behaviorKey').fill('l');
  await page.locator('#addBehaviorBtn').click();
  await expect(page.locator('.record-btn')).toContainText('Looking');
  await page.locator('.edit-btn').click();
  await expect(page.locator('#editModal')).toBeVisible();
  await page.locator('#cancelEditBtn').click();
});
test('legacy template and invalid import preserve definitions',async({page})=>{
  page.on('dialog',d=>d.accept());
  const input=page.locator('#loadBehaviorsInput');
  const load=async obj=>input.setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(obj))});
  await load({type:'behaviors_template',version:1,behaviors:[{name:'Looking',key:'l',color:'#123456',openIntervalIndex:99}]});
  await expect(page.locator('.record-btn')).toContainText('Looking');
  await load({behaviors:[{name:'Broken',key:'l',color:'bad'}]});
  await expect(page.locator('.record-btn')).toContainText('Looking');
  await expect(page.locator('.record-btn')).toHaveCount(1);
});
test('video timing and state roundtrip',async({page})=>{
  page.on('dialog',d=>d.accept());
  await page.locator('#videoFile').setInputFiles('tests/fixture.mp4');
  await expect.poll(()=>page.locator('#video').evaluate(v=>v.readyState)).toBeGreaterThan(0);
  await page.locator('#behaviorName').fill('Looking');
  await page.locator('#behaviorKey').fill('l');
  await page.locator('#addBehaviorBtn').click();
  await page.locator('#playBtn').click();
  await expect.poll(()=>page.locator('#video').evaluate(v=>v.paused)).toBe(false);
  await page.locator('.record-btn').click();
  await expect(page.locator('.active-label')).toHaveCount(1);
  await page.locator('#stopBtn').click();
  await expect(page.locator('.active-label')).toHaveCount(0);
  const download=page.waitForEvent('download');
  await page.locator('#saveStateBtn').click();
  const file=await download;
  const fs=require('node:fs/promises');
  const data=JSON.parse(await fs.readFile(await file.path(),'utf8'));
  expect(data.intervals).toHaveLength(1);
  expect(data.intervals[0].duration).toBeGreaterThanOrEqual(0);
  await page.locator('#loadStateInput').setInputFiles(await file.path());
  await expect(page.locator('.timeline-interval')).toHaveCount(1);
});
