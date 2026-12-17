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
for(const format of ['mp4','webm']) test('video timing and state roundtrip '+format,async({page},testInfo)=>{
  const dialogs=[];
  page.on('dialog',d=>{dialogs.push(d.message());return d.accept();});
  const mime=format==='mp4'?'video/mp4; codecs="avc1.64000d"':'video/webm; codecs="vp8"';
  const support=await page.locator('#video').evaluate((v,m)=>v.canPlayType(m),mime);
  console.log('Codec support',format,JSON.stringify(support));
  if(format==='mp4' && ['chrome','msedge'].includes(testInfo.project.name)) expect(support,'MP4 support required in branded browsers').not.toBe('');
  test.skip(!support,'Browser reports no decoder for '+mime);
  await page.evaluate(()=>{window.mediaDiagnostics=[];const v=document.querySelector('#video');for(const event of ['loadstart','loadedmetadata','canplay','error','abort','stalled'])v.addEventListener(event,()=>window.mediaDiagnostics.push({event,readyState:v.readyState,error:v.error?.message,code:v.error?.code}));});
  await page.locator('#videoFile').setInputFiles('tests/fixture.'+format);
  try {
    await expect.poll(()=>page.locator('#video').evaluate(v=>v.readyState),{timeout:20000}).toBeGreaterThan(0);
  } catch(e) {
    console.log('Media diagnostics',JSON.stringify(await page.evaluate(()=>window.mediaDiagnostics)),JSON.stringify(dialogs));
    throw e;
  }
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
  const csvDownload=page.waitForEvent('download');
  await page.locator('#downloadCsvBtn').click();
  const csv=await fs.readFile(await (await csvDownload).path(),'utf8');
  expect(csv.startsWith('\uFEFF')).toBe(true);
  expect(csv).toContain('behavior,key,start_sec,end_sec,duration_sec');
  expect(csv).toContain('"Looking","l"');
  const importState=async obj=>{
    const dialog=page.waitForEvent('dialog');
    await page.locator('#loadStateInput').setInputFiles({name:'state.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(obj))});
    await dialog;
  };
  await importState({...data,intervals:[{...data.intervals[0],start:-1}]});
  await expect(page.locator('.timeline-interval')).toHaveCount(1);
  await importState({...data,videoName:'wrong.mp4'});
  await expect(page.locator('.timeline-interval')).toHaveCount(1);
});
