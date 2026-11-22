import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
export async function startPreview() {
  const root=path.resolve('dist');
  const server=http.createServer((req,res)=>{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const requested=path.resolve(root,'.'+pathname);
    if(requested!==root && !requested.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
    let file=pathname==='/'?path.join(root,'index.html'):requested;
    if(!path.extname(file))file+='.html';
    const exists=fs.existsSync(file)&&fs.statSync(file).isFile();
    if(!exists)file=path.join(root,'404.html');
    const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.xml':'application/xml','.txt':'text/plain'};
    res.writeHead(exists?200:404,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  return {server,url:`http://127.0.0.1:${server.address().port}`};
}
