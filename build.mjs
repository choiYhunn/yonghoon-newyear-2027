import {createRequire} from "node:module"
import {readFileSync,writeFileSync} from "node:fs"
const require = createRequire(import.meta.url)
const esbuild = require("esbuild")
await esbuild.build({
 nodePaths:process.env.NODE_PATH?[process.env.NODE_PATH]:[],entryPoints:["src/main.js"], bundle:true, target:["es2020"], format:"iife",
 minify:true, outfile:"dist/app.js", legalComments:"inline"
})
if(process.argv.includes("--offline")){
 const script=readFileSync("dist/app.js","utf8")
 const style=readFileSync("dist/style.css","utf8").replace(/\.webp\?v=\d+/g,".webp")
 const types={mp4:"video/mp4",mp3:"audio/mpeg",woff2:"font/woff2",webp:"image/webp"}
 const file=readFileSync("dist/index.html","utf8").replace(/\.(js|css)\?v=\d+/g,".$1").replace('<head>','<head><meta name="offline">').replace('<link rel="stylesheet" href="style.css">',() => '<style>'+style+'</style>')
 .replace('<script src="app.js"></script>',()=>'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace(/assets\/[\w-]+\.(woff2|webp|mp3|mp4)/g,(path,ext)=>'data:'+types[ext]+';base64,'+readFileSync("dist/"+path).toString("base64"))
 .replace('</body>',()=>'<template id="licenses">'+readFileSync('dist/licenses.txt','utf8').replace(/</g,'&lt;')+'</template></body>')
 writeFileSync("새해인사_2027.html",file)
}