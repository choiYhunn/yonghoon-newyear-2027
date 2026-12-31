// Render the same WebGL portraits visitors get, with the original head atlas.
// Run from the project root. Set CHROME_PATH if Chrome is installed elsewhere.
import {createServer} from 'node:http'
import {spawn} from 'node:child_process'
import {createRequire} from 'node:module'
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {tmpdir} from 'node:os'
const esbuild=createRequire(import.meta.url)('esbuild')
const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'
const script=esbuild.buildSync({
  stdin:{contents:`
    import {world} from './src/world.js'
    import {moves} from './src/moves.js'
    ;(async()=>{
      const game=await world(document.createElement('canvas'))
      game.resize(196,196,1)
      const url=await game.portraits(0)
      if(!url?.startsWith('data:image/webp'))throw Error('Missing WebP output')
      await fetch('/poses',{method:'POST',body:await (await fetch(url)).blob()})
    })().catch(err=>fetch('/error',{method:'POST',body:err.stack||String(err)}))
  `,resolveDir:process.cwd()},
  bundle:true,write:false,nodePaths:process.env.NODE_PATH?[process.env.NODE_PATH]:[]
}).outputFiles[0].contents
let child,origin,profile
const server=createServer(async(req,res)=>{
  if(req.url==='/'){res.setHeader('Content-Type','text/html;charset=utf-8');return res.end('<!doctype html><meta charset="utf-8"><body><script src="/render.js"></script>')}
  if(req.url==='/render.js'){res.setHeader('Content-Type','text/javascript');return res.end(script)}
  if(req.url==='/assets/head-uv.webp'){res.setHeader('Content-Type','image/webp');return res.end(readFileSync('dist/assets/head-uv.webp'))}
  if(req.method!=='POST'||req.headers.origin!==origin||!['/poses','/error'].includes(req.url)){res.writeHead(404);return res.end()}
  const chunks=[]
  for await(const part of req)chunks.push(part)
  const bytes=Buffer.concat(chunks)
  res.end('ok')
  if(req.url==='/poses'&&bytes.toString('ascii',8,12)==='WEBP'){
    writeFileSync('dist/assets/mini.webp',bytes)
    console.log('Rendered dist/assets/mini.webp',bytes.length)
    finish(0)
  }else{console.error(bytes.toString().slice(0,2000));finish(1)}
})
const timeout=setTimeout(()=>{console.error('Render timed out');finish(1)},120000)
function finish(code){
  clearTimeout(timeout)
  process.exitCode=code
  server.close();server.closeAllConnections()
  if(child)child.kill()
}
server.listen(0,'127.0.0.1',()=>{
  origin='http://127.0.0.1:'+server.address().port
  profile=mkdtempSync(join(process.env.RENDER_TEMP||tmpdir(),'yh-poses-'))
  child=spawn(chrome,['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-timer-throttling','--enable-unsafe-swiftshader','--user-data-dir='+profile,origin+'/'],{windowsHide:true,stdio:'ignore'})
  child.on('error',e=>{console.error(e.message);finish(1)})
  child.on('close',()=>{
    if(server.listening)finish(1)
    try{rmSync(profile,{recursive:true,force:true,maxRetries:4,retryDelay:250})}catch{console.warn('Render profile still in use:',profile)}
  })
})
