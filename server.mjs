import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {createHash} from 'node:crypto';
import {pipeline} from 'node:stream/promises';
const root = new URL('./public/',import.meta.url);
const files = {'/':['index.html','text/html; charset=utf-8'],'/index.html':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/icon.svg':['icon.svg','image/svg+xml'],'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json']};
const page=await readFile(new URL('index.html',root),'utf8');
const inlineScript=page.match(/<script>([\s\S]*?)<\/script>/)[1];
const scriptHash=createHash('sha256').update(inlineScript).digest('base64');
const base='https://integrate.api.nvidia.com/v1';
const limit=28*1024*1024;
const json=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
const readBody=async(req)=>{let n=0, chunks=[];for await(const chunk of req){n+=chunk.length;if(n>limit)throw Object.assign(new Error('Dosya veya sohbet çok büyük.'),{status:413});chunks.push(chunk);}return JSON.parse(Buffer.concat(chunks).toString('utf8'));};
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Permissions-Policy','microphone=(self), camera=(self)');res.setHeader('Content-Security-Policy',`default-src 'self'; script-src 'self' 'sha256-${scriptHash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'`);
 const path=new URL(req.url,'http://localhost').pathname;
 const cors=req.headers.origin==='null'||(process.env.ALLOWED_ORIGIN&&req.headers.origin===process.env.ALLOWED_ORIGIN);
 if(cors){res.setHeader('Access-Control-Allow-Origin',req.headers.origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');}
 if(req.method==='OPTIONS'&&path.startsWith('/api/')){res.writeHead(cors?204:403);res.end();return;}
 try {
  if(req.method==='GET'&&files[path]){const [f,mime]=files[path];res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-cache'});res.end(await readFile(fileURLToPath(new URL(f,root))));return;}
  if(req.method!=='POST'||!['/api/chat','/api/models'].includes(path))return json(res,404,{error:'Bulunamadı.'});
  if(!String(req.headers['content-type']||'').includes('application/json'))return json(res,415,{error:'JSON gerekli.'});
  if(req.headers['sec-fetch-site']==='cross-site'&&!cors)return json(res,403,{error:'Geçersiz istek.'});
  const body=await readBody(req);const key=typeof body.key==='string'?body.key.trim():'';
  if(!key||key.length>512||/[\r\n]/.test(key))return json(res,400,{error:'Geçerli NVIDIA API anahtarını gir.'});
  const ctl=new AbortController();res.on('close',()=>ctl.abort());const timer=setTimeout(()=>ctl.abort(),180000);
  try{
   const headers={'Authorization':`Bearer ${key}`,'Content-Type':'application/json','Accept':path==='/api/chat'?'text/event-stream':'application/json'};
   let upstream;
   if(path==='/api/models')upstream=await fetch(base+'/models',{headers,signal:ctl.signal});
   else {
    if(typeof body.model!=='string'||!/^[\w.\/-]{1,180}$/.test(body.model)||!Array.isArray(body.messages)||!body.messages.length||body.messages.length>100)return json(res,400,{error:'Model veya mesajlar geçersiz.'});
    const payload={model:body.model,messages:body.messages,stream:true,max_tokens:8192};
    if(body.model==='moonshotai/kimi-k3.1-pro'){payload.max_tokens=16384;payload.reasoning_effort='low';payload.seed=0;}
    upstream=await fetch(base+'/chat/completions',{method:'POST',headers,body:JSON.stringify(payload),signal:ctl.signal});
   }
   if(!upstream.ok){const raw=await upstream.text();let msg='NVIDIA API isteği başarısız.';try{const e=JSON.parse(raw);msg=e.error?.message||e.detail||e.message||msg;}catch{};return json(res,upstream.status,{error:String(msg).replaceAll(key,'[gizli]').slice(0,1000)});}
   res.writeHead(200,{'Content-Type':upstream.headers.get('content-type')||'application/json','Cache-Control':'no-store, no-transform','X-Accel-Buffering':'no'});if(upstream.body)await pipeline(Readable.fromWeb(upstream.body),res);else res.end();
  }finally{clearTimeout(timer);}
 }catch(e){if(!res.headersSent)json(res,e.status|| (e instanceof SyntaxError?400:502),{error:e.status?e.message:'Sunucu NVIDIA API ile iletişim kuramadı. Tekrar dene.'});else res.end();}
});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('Chat server ready'));
