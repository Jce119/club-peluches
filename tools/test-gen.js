/* Pruebas de contenido. Uso: python3 tools/build.py && node tools/test-gen.js
   Genera miles de ejercicios por juego, nivel e idioma y comprueba respuestas, opciones,
   cuentas, límites de dificultad, clips de voz, premios y la carga segura de copias. */
const fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
let src=fs.readFileSync(path.join(__dirname,".out","game.js"),"utf8");
const el=()=>({innerHTML:"",addEventListener(){},getContext:()=>({}),classList:{add(){},remove(){},contains(){return false}},dataset:{},style:{}});
global.document={getElementById:()=>el(),querySelector:()=>null,querySelectorAll:()=>[],documentElement:{},body:{appendChild(){},insertAdjacentHTML(){}},createElement:()=>el(),addEventListener(){},visibilityState:"visible",fonts:{load:()=>Promise.resolve()}};
global.window={addEventListener(){}};global.localStorage={getItem:()=>null,setItem(){}};global.location={protocol:"file:"};global.navigator={};global.fetch=()=>Promise.reject();
const CLIPS={};for(const l of ["es","ca","en"])CLIPS[l]=new Set(Object.keys(JSON.parse(fs.readFileSync(path.join(R,"voz","a-"+l+".json"),"utf8"))));
global.__CLIPS=CLIPS;
src=src.slice(0,src.lastIndexOf("migrate();save();"))+`
const fail=m=>{throw new Error(m)};const miss=new Set();
const chk=list=>{for(const [tx,l] of list||[])if(!__CLIPS[l].has(fnv(String(tx))))miss.add(l+": "+tx)};
for(const L of ["es","ca","en"]){S.lang=L;for(const up of [true,false]){S.up=up;
 for(const id in TIERS){if(!GEN[id]||!LEN[id]||!T[id]||!GL[id])fail("config "+id);
  for(let l=1;l<=TIERS[id];l++)for(let k=0;k<300;k++){const it=GEN[id](l);
   if(!it.text||!it.say||!it.say.length||!it.key)fail("texto "+id+l);chk(it.say);chk(it.short);chk(it.after);
   if(it.kind==="order"){if(!it.pieces.length||it.extra.some(x=>it.pieces.includes(x)))fail("orden "+id+l)}
   else if(it.kind==="trace"){if(!it.glyph)fail("trazo "+id)}
   else if(it.kind==="path"){if(!Array.isArray(it.strokes)||!it.strokes.length||it.strokes.some(st=>!st.length||st.some(p=>!isFinite(p[0])||!isFinite(p[1]))))fail("trazos "+id+l+" "+it.key)}
   else{const m=it.opts.filter(o=>o.v===it.ans).length,u=new Set(it.opts.map(o=>o.v)).size,uh=new Set(it.opts.map(o=>o.h)).size;
    if(m!==1||u!==it.opts.length||uh!==it.opts.length)fail("opciones "+id+" nivel "+l+" "+JSON.stringify(it.opts.map(o=>o.v))+" resp "+it.ans)}
  }}
 for(const k in T)if(!T[k][L])fail("falta texto "+k+" en "+L);
 chk(VOZ.map(k=>[T[k][L],L]));chk(PRAISE[L].map(x=>[x,L]));
 if(ITEMS.some(i=>!DRAW[i.id]||!i.n[L]||!T["s_"+i.slot]||(!i.ex&&!i.price)))fail("complemento");
}}
S.lang="es";
for(let l=1;l<=TIERS.add;l++)for(let k=0;k<300;k++){const it=GEN.add(l);const m=it.vis.match(/(\\d+) \\+ (\\d+|\\?) = (\\d+|\\?)/);const a=+m[1];if(m[2]==="?"){if(a+it.ans!==+m[3])fail("suma")}else if(a+ +m[2]!==it.ans||it.ans>100)fail("suma "+l)}
for(let l=1;l<=TIERS.sub;l++)for(let k=0;k<300;k++){const it=GEN.sub(l);const m=it.vis.match(/(\\d+) − (\\d+) = \\?/);if(+m[1]- +m[2]!==it.ans||it.ans<0)fail("resta "+l)}
for(const g of ["add","sub"])for(let l=1;l<=TIERS[g];l++)for(let k=0;k<300;k++){const it=GEN[g](l);const m=it.vis.match(/(\\d+) [+−] (\\d+) = \\?/);if(m){const a=+m[1],b=+m[2];if(g==="add"&&(a%10)+(b%10)>9&&a>10&&b>=10)fail("llevada "+a+"+"+b);if(g==="sub"&&a>20&&(a%10)<(b%10))fail("llevada "+a+"-"+b)}}
for(let l=1;l<=TIERS.line;l++)for(let k=0;k<300;k++){const it=GEN.line(l);const mx=+it.key.slice(2).split("_")[0];if(mx>20||it.opts.some(o=>o.v<0||o.v>mx))fail("recta "+l)}
for(let l=1;l<=TIERS.money;l++)for(let k=0;k<300;k++)if(GEN.money(l).ans>20)fail("dinero");
for(let l=1;l<=2;l++)for(let k=0;k<300;k++){const it=GEN.bal(l),tx=[...it.vis.matchAll(/y="([\\d.]+)" font-size="\\d+" text-anchor="middle">([^<]+)</g)].map(m=>[m[2],+m[1]]);if(tx.length!==2)fail("balanza");const low=tx[0][1]>tx[1][1]?tx[0][0]:tx[1][0],high=low===tx[0][0]?tx[1][0]:tx[0][0];if(it.ans!==(it.text===T.q_heavy[S.lang]?low:high))fail("balanza al revés")}
for(let l=1;l<=TIERS.sudo;l++)for(let k=0;k<300;k++)if(!GEN.sudo(l).det)fail("sudoku "+l);
for(let k=0;k<300;k++){if(GEN.e_num(1).opts.some(o=>o.v<1||o.v>5))fail("e_num1");if(GEN.e_num(5).opts.some(o=>o.v<10||o.v>100))fail("e_num5")}
for(const id in TIERS)if(tierOf(id,MAXL[id])!==TIERS[id]||tierOf(id,1)!==1)fail("tramos "+id);
if(COLL.length!==12||COLL.some(c=>c.s.length!==10||!ITEM[c.x]||!ITEM[c.x].ex)||new Set(STICK).size!==120)fail("colecciones");
if(REW.length!==49||REWSET.size!==49||!REW_OLD.every(k=>REWSET.has(k))||REW.some(k=>k[0]!=="s"&&!PG(k)))fail("premios de destino "+REW.length);
if(PORD.length!==PICS.length||new Set(PORD).size!==PICS.length||PORD.some(k=>!PG(k)||PG(k).big))fail("orden de dibujos");
{const fs=require("fs"),path=require("path");for(const a of PICS.concat(RPICS))for(const f of ["dib/"+a[0]+".png","dib/th/"+a[0]+".png"])if(!fs.existsSync(path.join(__dirname,"..",f)))fail("falta "+f)}
if(ITEMS.filter(i=>!i.ex).some(i=>i.price<=0))fail("precios");
const badIn=JSON.parse('{"r11":true,"r14":true,"gift500":true,"v7":true,"v17":true,"__proto__":{"pwn":1},"ch":{"type":"zzz"},"st":["<img src=x>","🦊"],"own":["nope","bow"],"place":{"0":[{"e":"<b>","x":5,"y":5},{"e":"🦊","x":500,"y":-3}]},"colr":{"0":{"1":"red;x","2":"#112233"}},"wearBy":{"g":{"head":"nope","body":"tshirt"},"p":{}},"coins":"12abc","tro":{"add":9},"g":{"add":{"done":[3,9,"x"]},"zz":{}}}');
const n=norm(badIn);if(({}).pwn||n.pwn||n.st.length!==1||n.own.join()!=="bow"||n.place[0].length!==1||n.place[0][0].x!==100||Object.keys(n.colr[0]).join()!=="2"||n.wearBy.g.head||n.wearBy.g.body!=="tshirt"||n.ch.type!=="girlP"||n.tro.add!==4||n.g.zz||n.g.add.done.join()!=="3,3,0")fail("carga segura "+JSON.stringify(n).slice(0,300));
console.log("juegos",Object.keys(TIERS).length,"estaciones",Object.values(MAXL).reduce((a,b)=>a+b,0),"complementos",ITEMS.length,"(exclusivos "+ITEMS.filter(i=>i.ex).length+")","pegatinas",STICK.length,"premios de destino",REW.length);
if(miss.size){console.log("CLIPS_QUE_FALTAN",miss.size);console.log([...miss].slice(0,40).join("\\n"));fs.writeFileSync(require("path").join(__dirname,".out","missing.json"),JSON.stringify([...miss].map(x=>{const i=x.indexOf(": ");return{l:x.slice(0,i),t:x.slice(i+2)}})))}else console.log("CLIPS_OK");
console.log("GEN_OK");`;
eval(src);
