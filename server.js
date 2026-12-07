import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain'};
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const pathname=decodeURIComponent(url.pathname);
 let file=pathname.startsWith('/public/')?pathname.slice(1):['/style.css','/app.js','/projects.js'].includes(pathname)?pathname.slice(1):'index.html';
 if(file.includes('..')){res.writeHead(403);res.end();return;}
 try{const data=await readFile(path.join(root,file));res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end('Not found');}
}).listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('Portfolio running on port '+(process.env.PORT||3000)));
