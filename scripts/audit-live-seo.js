import fs from 'node:fs';
import { load } from 'cheerio';
const routes=JSON.parse(fs.readFileSync('dist/seo-routes.json','utf8'));
const origin=process.env.SEO_ORIGIN || 'https://www.lakdecor.com';
const results=[];
for(let i=0;i<routes.length;i+=4){
  const batch=await Promise.all(routes.slice(i,i+4).map(async route=>{
    try{
      const response=await fetch(origin+route.path,{signal:AbortSignal.timeout(20000)});
      const html=await response.text(),$=load(html);
      return {path:route.path,status:response.status,finalUrl:response.url,title:$('title').text(),canonical:$('link[rel="canonical"]').attr('href'),h1:$('h1').text().replace(/\s+/g,' ').trim(),genericShell:html.includes('static-prerender-shell'),expectedCanonical:'https://www.lakdecor.com'+route.canonical};
    }catch(error){return {path:route.path,error:error.message};}
  }));results.push(...batch);
}
const probes=[];
for(const path of ['/robots.txt','/sitemap.xml','/seo-audit-missing-url']){
  try{const r=await fetch(origin+path,{signal:AbortSignal.timeout(15000)});probes.push({path,status:r.status});}catch(error){probes.push({path,error:error.message});}
}
for(const url of ['http://www.lakdecor.com/','https://lakdecor.com/']){
  try{const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000)});probes.push({url,status:r.status,location:r.headers.get('location')});}catch(error){probes.push({url,error:error.message});}
}
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync('artifacts/seo-live.json',JSON.stringify({checkedAt:new Date().toISOString(),origin,routes:results,probes},null,2));
console.log(JSON.stringify({checked:results.length,ok:results.filter(r=>r.status===200).length,genericShells:results.filter(r=>r.genericShell).length,canonicalMismatches:results.filter(r=>r.canonical!==r.expectedCanonical).length,errors:results.filter(r=>r.error),probes},null,2));
if(process.argv.includes('--verify')){
  if(results.some(r=>r.status!==200||r.genericShell||r.canonical!==r.expectedCanonical)||probes.find(p=>p.path==='/seo-audit-missing-url')?.status!==404)process.exitCode=1;
}
