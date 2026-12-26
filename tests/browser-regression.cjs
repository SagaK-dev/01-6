const { webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
const server = http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html)});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await webkit.launch({headless:true});
 try {
  for(const [width,height] of [[320,568],[375,812],[812,375],[1280,800]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500});
   const errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(!r.url().startsWith(url))external.push(r.url())});
   await page.goto(url);
   await page.evaluate(()=>{localStorage.setItem('maze-run-best-23','Infinity');localStorage.setItem('maze-run-best-11','-5')});
   await page.locator('#size').selectOption('23');
   assert.equal(await page.locator('.cell').count(),529);
   assert.equal(await page.locator('#best').innerText(),'—');
   const rects=await page.locator('.cell').evaluateAll(cs=>cs.map(c=>{const r=c.getBoundingClientRect();return [r.width,r.height]}));
   const [w,h]=rects[0];
   assert.ok(Math.abs(w-h)<0.1);
   assert.ok(rects.every(([a,b])=>Math.abs(a-w)<0.1&&Math.abs(b-h)<0.1),'uneven maze grid');
   await page.locator('#size').selectOption('11');
   assert.equal(await page.locator('.cell').count(),121);
   assert.equal(await page.locator('#best').innerText(),'—');
   const path=await page.evaluate(()=>{const q=[[1,1,[]]],seen=new Set(['1,1']);while(q.length){const [cx,cy,m]=q.shift();if(cx===n-2&&cy===n-2)return m;for(const [dx,dy,k] of [[1,0,'ArrowRight'],[-1,0,'ArrowLeft'],[0,1,'ArrowDown'],[0,-1,'ArrowUp']]){const xx=cx+dx,yy=cy+dy,key=xx+','+yy;if(grid[yy]?.[xx]===0&&!seen.has(key)){seen.add(key);q.push([xx,yy,[...m,k]])}}}});
   const original=await page.evaluate(()=>JSON.stringify(grid));
   await page.locator('#start').focus();
   const d={ArrowLeft:'-1,0',ArrowRight:'1,0',ArrowUp:'0,-1',ArrowDown:'0,1'};
   for(const k of path){if(width<500)await page.locator('[data-move="'+d[k]+'"]').tap();else await page.keyboard.press(k)}
   assert.match(await page.locator('#status').innerText(),/ゴール/);
   assert.ok(await page.evaluate(()=>Number(localStorage.getItem('maze-run-best-11'))>0));
   await page.locator('#retry').click();
   assert.equal(await page.evaluate(()=>JSON.stringify(grid)),original);
   assert.equal(await page.locator('#steps').innerText(),'0');
   assert.deepEqual(errors,[]);
   assert.deepEqual(external,[]);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
   console.log('PASS '+width+'x'+height);
   await page.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
