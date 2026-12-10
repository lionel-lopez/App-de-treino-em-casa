const http=require("http"),fs=require("fs"),path=require("path");
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".json":"application/json",".webmanifest":"application/manifest+json",".svg":"image/svg+xml",".jpg":"image/jpeg",".png":"image/png"};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split("?")[0]); if(p==="/")p="/index.html";
  const f=path.join(__dirname,p);
  fs.readFile(f,(e,d)=>{ if(e){res.writeHead(404);return res.end("404");}
    res.writeHead(200,{"Content-Type":types[path.extname(f)]||"application/octet-stream","Cache-Control":"no-cache"}); res.end(d);});
}).listen(4173,()=>console.log("http://localhost:4173"));
