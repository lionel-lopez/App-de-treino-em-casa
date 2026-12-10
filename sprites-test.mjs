import sharp from "sharp";
import fs from "node:fs";
const ex = JSON.parse(fs.readFileSync("exercises.json","utf8"));
const W=320,H=240,COLS=8;
const cells=[];
for(const e of ex) for(let i=0;i<2;i++) cells.push("img/"+e.imagens[i]);
const ROWS=Math.ceil(cells.length/COLS);
const comps=[];
for(let i=0;i<cells.length;i++){
  const buf=await sharp(cells[i]).resize(W,H,{fit:"cover",position:"centre"}).toBuffer();
  comps.push({input:buf,left:(i%COLS)*W,top:Math.floor(i/COLS)*H});
}
await sharp({create:{width:COLS*W,height:ROWS*H,channels:3,background:"#0f120f"}})
  .composite(comps).webp({quality:55,effort:5}).toFile("sprites/poses.webp");
const kb=(fs.statSync("sprites/poses.webp").size/1024).toFixed(0);
console.log("poses.webp",kb+"KB",COLS+"x"+ROWS,cells.length,"cells",COLS*W+"x"+ROWS*H);
