"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const port = Number(process.env.PORT || 8080);
const types = {".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml", ".webmanifest":"application/manifest+json", ".pdf":"application/pdf", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".webp":"image/webp", ".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation"};
http.createServer((req,res)=>{
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname); }
  catch { res.writeHead(400); return res.end("Bad request"); }
  if (pathname.endsWith("/")) pathname += "index.html";
  const target = path.resolve(root, "." + pathname);
  if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.stat(target,(err,st)=>{
    if (err || !st.isFile()) { res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"}); return res.end("Not found"); }
    res.writeHead(200,{"Content-Type":types[path.extname(target).toLowerCase()] || "application/octet-stream", "Cache-Control":"no-cache", "X-Content-Type-Options":"nosniff"});
    if (pathname.endsWith('/config.js')) return res.end("window.LEARNING_API_BASE=''; window.LEARNING_STATIC_MODE=true;\n");
    fs.createReadStream(target).pipe(res);
  });
}).listen(port,"0.0.0.0",()=>console.log(`Lop 6 Learning preview: http://localhost:${port}`));
