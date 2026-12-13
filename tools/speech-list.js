/* Imprime en JSON todas las frases que el juego locuta: [{l,k,t}] (k = clave del clip). */
const fs=require("fs"),path=require("path");
let src=fs.readFileSync(path.join(__dirname,".out","game.js"),"utf8");
const el=()=>({innerHTML:"",addEventListener(){},getContext:()=>({}),classList:{add(){},remove(){},contains(){return false}},dataset:{},style:{}});
global.document={getElementById:()=>el(),querySelector:()=>null,querySelectorAll:()=>[],documentElement:{},body:{appendChild(){},insertAdjacentHTML(){}},createElement:()=>el(),addEventListener(){},visibilityState:"visible",fonts:{load:()=>Promise.resolve()}};
global.window={addEventListener(){}};global.localStorage={getItem:()=>null,setItem(){}};global.location={protocol:"file:"};global.navigator={};global.fetch=()=>Promise.reject();
src=src.slice(0,src.lastIndexOf("migrate();save();"))+`const seen=new Set(),out=[];for(const [t,l] of allSpeech()){const k=fnv(String(t));if(!seen.has(l+k)){seen.add(l+k);out.push({l,k,t:String(t)})}}process.stdout.write(JSON.stringify(out));`;
eval(src);
