import fs from 'node:fs';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import { startPreview } from './preview-server.js';
const routes=JSON.parse(fs.readFileSync('dist/seo-routes.json','utf8'));
const {server,url}=await startPreview();
const browser=await chromium.launch({channel:'chromium'});
const errors=[], failedAssets=[],results=[];
try {
  const context=await browser.newContext({viewport:{width:1440,height:1000}});
  await context.route('**/*',route=>new URL(route.request().url()).origin===url?route.continue():route.abort());
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('ERR_FAILED')&&msg.location().url!==url+'/not-a-real-page')errors.push(msg.text());});
  page.on('response',response=>{if(response.url().startsWith(url+'/assets/')&&response.status()>=400)failedAssets.push(response.url());});
  for(const route of routes){
    const response=await page.goto(url+route.path,{waitUntil:'networkidle'});
    assert.equal(response.status(),200,route.path);
    assert.equal(await page.title(),route.title,route.path+' runtime title');
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://www.lakdecor.com'+route.canonical);
    assert.equal(await page.locator('main h1').count(),1);
    assert.equal(await page.locator('script[type="application/ld+json"]').count(),1);
    assert.ok(await page.locator('main').innerText());
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    assert.equal(overflow,false,route.path+' horizontal overflow');
    results.push({path:route.path,status:response.status(),title:await page.title()});
  }
  // Client navigation must replace metadata and retain working page interactions.
  await page.goto(url+'/gallery',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Birthdays',exact:true}).click();
  assert.ok((await page.locator('main img').count())>1);
  await page.locator('main img').nth(1).click();
  await expect(page.getByRole('button',{name:'Close Lightbox'})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.goto(url+'/wedding-decoration-pondicherry',{waitUntil:'networkidle'});
  const faq=page.locator('button[aria-controls^="faq-answer-"]').nth(1);
  await faq.click();await expect(faq).toHaveAttribute('aria-expanded','true');
  await page.getByRole('link',{name:'Explore the Event Photo Gallery',exact:false}).click();
  await page.waitForURL(url+'/gallery');
  await page.waitForFunction(()=>document.title.includes('Gallery'));
  assert.equal(await page.locator('script[type="application/ld+json"]').count(),1);
  const missing=await page.goto(url+'/not-a-real-page',{waitUntil:'networkidle'});assert.equal(missing.status(),404);
  assert.equal((await page.locator('main h1').innerText()).replace(/\s+/g,' '),'Page Not Found');
  assert.match(await page.locator('meta[name="robots"]').getAttribute('content'),/noindex/);
  fs.mkdirSync('artifacts',{recursive:true});
  await page.goto(url+'/',{waitUntil:'networkidle'});await page.screenshot({path:'artifacts/home-desktop.png',fullPage:true});
  const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1});
  await mobile.route('**/*',route=>new URL(route.request().url()).origin===url?route.continue():route.abort());
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(e.message));
  for(const path of ['/','/wedding-decoration-pondicherry','/birthday-decoration-pondicherry','/services/baby-shower-events','/gallery','/contact']){
    await phone.goto(url+path,{waitUntil:'networkidle'});
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,path+' mobile overflow');
    assert.equal(await phone.locator('main h1').count(),1);
  }
  await phone.goto(url+'/',{waitUntil:'networkidle'});await phone.screenshot({path:'artifacts/home-mobile.png',fullPage:true});
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const crawler=await nojs.newPage();
  await crawler.goto(url+'/birthday-decoration-pondicherry');
  assert.ok((await crawler.locator('main').innerText()).includes('Home birthday decoration'));
  assert.ok(await crawler.locator('main h1').isVisible());
  assert.equal(await crawler.locator('main h1').evaluate(e=>getComputedStyle(e).opacity),'1');
  await crawler.screenshot({path:'artifacts/landing-no-javascript.png',fullPage:true});
  assert.deepEqual(failedAssets,[],'Broken browser assets');
  assert.deepEqual(errors,[],'Runtime/hydration/console errors');
  fs.writeFileSync('artifacts/browser-validation.json',JSON.stringify({routes:results,mobileRoutes:6,noJavaScript:true,errors,failedAssets},null,2));
  console.log(`PASS: ${routes.length} desktop routes, 6 mobile routes, navigation, FAQ, gallery, 404 and no-JavaScript content; zero hydration/runtime errors.`);
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
