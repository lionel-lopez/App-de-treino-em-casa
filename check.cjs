const fs=require('fs');
const ex=require('./exercises.json');
let bad=[];
for(const e of ex){ if(!e.imagens || e.imagens.length<2){bad.push(e.id+' sem imgs');continue;} for(const p of e.imagens){ const f='img/'+p; if(!fs.existsSync(f)) bad.push(e.id+' falta '+p); else if(fs.statSync(f).size<3000) bad.push(e.id+' pequeno '+p+' '+fs.statSync(f).size);} }
console.log('total', ex.length, 'bad', bad.length);
bad.forEach(b=>console.log(b));
console.log(JSON.stringify(ex[0]).slice(0,300));
