const IC={back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l-7 7 7 7"/></svg>',
spk:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="currentColor" width="34" height="34"><path d="M7 10V8a5 5 0 0110 0v2h1a2 2 0 012 2v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7a2 2 0 012-2zm2 0h6V8a3 3 0 00-6 0z"/></svg>'};

/* ---------- sonido y voz ---------- */
let AC=null;
function ensureAC(){try{if(!AC||AC.state==="closed")AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running"){const r=AC.resume();if(r&&r.catch)r.catch(()=>{})}}catch(e){}return AC}
try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
const SIL="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVBi7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
let HA=null;try{HA=new Audio();HA.setAttribute("playsinline","");HA.preload="auto"}catch(e){}let HAok=false,HAbusy=false;
function unlockAudio(){ensureAC();
  try{const s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,22050);s.connect(AC.destination);s.start(0)}catch(e){}
  if(HA&&!HAok&&!HAbusy){try{HA.src=SIL;const r=HA.play();if(r&&r.then)r.then(()=>{HAok=true}).catch(()=>{});else HAok=true}catch(e){}}}
["touchend","click","keydown","pointerup"].forEach(ev=>document.addEventListener(ev,unlockAudio,{capture:true,passive:true}));
const wake=()=>{if(document.visibilityState!=="hidden"&&AC&&AC.state!=="running")ensureAC()};
document.addEventListener("visibilitychange",wake);window.addEventListener("pageshow",wake);window.addEventListener("focus",wake);
function tone(seq){
  if(!S.snd||!ensureAC())return;
  try{let t0=AC.currentTime+.01;seq.forEach(([f,d,ty])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty||"triangle";o.frequency.value=f;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.16,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+d+.03);t0+=d*.55})}catch(e){}
}
const SND={ok:()=>tone([[523,.16],[659,.16],[784,.3]]),no:()=>tone([[233,.18,"sine"],[196,.24,"sine"]]),tap:()=>tone([[660,.07]]),
up:()=>tone([[523,.14],[659,.14],[784,.14],[1047,.22],[784,.12],[1047,.45]]),win:()=>tone([[523,.16],[587,.16],[659,.16],[784,.16],[880,.16],[1047,.55]])};
let voices=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){}};
if("speechSynthesis" in window){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
const CODE={es:"es-ES",ca:"ca-ES",en:"en-GB"};
function voiceFor(l){const c=voices.filter(v=>v.lang.replace("_","-").toLowerCase().startsWith(l));if(!c.length)return null;const sc=v=>(/premium|enhanced|mejorad|millorad|siri|google|natural/i.test(v.name)?4:0)+(v.lang.replace("_","-")===CODE[l]?2:0);return c.sort((a,b)=>sc(b)-sc(a))[0]}
const VFILE=/*VFILE*/{};
const CLIPS={},BUF=new Map();let sayTok=0,curSrc=null;
function loadClips(l){
  if(CLIPS[l])return CLIPS[l].p;const o={d:null,p:null};CLIPS[l]=o;
  o.p=fetch(VFILE[l]||("a-"+l+".json")).then(r=>r.ok?r.json():null).then(d=>{o.d=d}).catch(()=>{o.d=null});return o.p;
}
function clipB64(text,l){const set=CLIPS[l]&&CLIPS[l].d;return set?set[fnv(String(text))]||null:null}
function presetBuf(text,l){
  const b64=clipB64(text,l);if(!b64||!AC)return Promise.resolve(null);
  const ck=l+fnv(String(text));if(BUF.has(ck))return Promise.resolve(BUF.get(ck));
  return new Promise(res=>{try{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    const done=b=>{if(b){BUF.set(ck,b);if(BUF.size>70)BUF.delete(BUF.keys().next().value)}res(b||null)};
    const pr=AC.decodeAudioData(u.buffer,done,()=>res(null));if(pr&&pr.catch)pr.catch(()=>res(null))}catch(e){res(null)}});
}
function clipBuf(text,l){const rb=AC?recBuf(text,l):null;return rb?rb.then(b=>b||presetBuf(text,l)):presetBuf(text,l)}
function playBuf(b){return new Promise(res=>{try{const s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);let end=false;const fin=()=>{if(!end){end=true;res()}};s.onended=fin;curSrc=s;s.start();setTimeout(fin,b.duration*1000+400)}catch(e){res()}})}
function playHA(b64){return new Promise(res=>{let end=false;const fin=ok=>{if(!end){end=true;HAbusy=false;res(ok)}};
  if(!HA)return fin(false);try{HAbusy=true;HA.onended=()=>fin(true);HA.onerror=()=>fin(false);HA.src="data:audio/mpeg;base64,"+b64;const r=HA.play();if(r&&r.then)r.then(()=>{HAok=true}).catch(()=>fin(false));setTimeout(()=>fin(true),9000)}catch(e){fin(false)}})}
function ttsSay(tx,l){return new Promise(res=>{if(!("speechSynthesis" in window))return res();try{const u=new SpeechSynthesisUtterance(String(tx));u.lang=CODE[l];const v=voiceFor(l);if(v)u.voice=v;u.rate=.92;u.onend=res;u.onerror=res;speechSynthesis.speak(u);setTimeout(res,7000)}catch(e){res()}})}
function stopSay(){sayTok++;try{if(curSrc)curSrc.stop()}catch(e){}curSrc=null;try{if(HAbusy){HA.pause();HAbusy=false}}catch(e){}try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}}
async function say(list,force){
  stopSay();if((!S.voice&&!force)||!list||!list.length)return;const tok=sayTok;ensureAC();
  await Promise.race([Promise.all([...new Set(list.map(x=>x[1]))].map(loadClips)),sleep(2500)]);
  if(AC&&AC.state!=="running"){try{await Promise.race([AC.resume(),sleep(400)])}catch(e){}}
  for(const [tx,l] of list){
    if(tok!==sayTok)return;
    const live=AC&&AC.state==="running";
    if(live){const b=await clipBuf(tx,l);if(tok!==sayTok)return;if(b){await playBuf(b);if(tok!==sayTok)return;await sleep(110);continue}}
    const b64=clipB64(tx,l);
    if(b64){const ok=await playHA(b64);if(tok!==sayTok)return;if(ok){await sleep(110);continue}}
    await ttsSay(tx,l);
  }
}

/* ---------- voz grabada por la familia ---------- */
const RECMAP=new Map();let recDB=null;
function decodeAB(ab){return new Promise(res=>{try{ensureAC();const pr=AC.decodeAudioData(ab,b=>res(b),()=>res(null));if(pr&&pr.catch)pr.catch(()=>res(null))}catch(e){res(null)}})}
function recOpen(){return new Promise(res=>{try{const r=indexedDB.open("clubpeluches-voz",1);r.onupgradeneeded=()=>{try{r.result.createObjectStore("clips")}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}})}
async function recInit(){recDB=await recOpen();if(!recDB)return;try{const rq=recDB.transaction("clips","readonly").objectStore("clips").openCursor();rq.onsuccess=()=>{const c=rq.result;if(c){RECMAP.set(c.key,c.value);c.continue()}else if(view==="rec")renderRec()}}catch(e){}}
function recPut(k,ab){RECMAP.set(k,ab);BUF.delete("r"+k);try{recDB.transaction("clips","readwrite").objectStore("clips").put(ab,k)}catch(e){}}
function recDel(k){RECMAP.delete(k);BUF.delete("r"+k);try{recDB.transaction("clips","readwrite").objectStore("clips").delete(k)}catch(e){}}
function audible(b){try{if(!b||b.duration<.25)return false;const d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i+=8){const v=d[i]<0?-d[i]:d[i];if(v>pk)pk=v}return pk>.02}catch(e){return false}}
function recBuf(text,l){const rk=l+fnv(String(text));if(!RECMAP.has(rk))return null;if(BUF.has("r"+rk))return Promise.resolve(BUF.get("r"+rk));return decodeAB(RECMAP.get(rk).slice(0)).then(b=>{if(!audible(b))return null;BUF.set("r"+rk,b);return b})}
function toWav(buf){
  const ch=buf.numberOfChannels,len=buf.length,sr=buf.sampleRate,m=new Float32Array(len);
  for(let c=0;c<ch;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)m[i]+=d[i]/ch}
  let peak=0;for(let i=0;i<len;i++){const v=Math.abs(m[i]);if(v>peak)peak=v}
  const th=Math.max(.015,peak*.07);let a=0,b=len-1;while(a<len&&Math.abs(m[a])<th)a++;while(b>a&&Math.abs(m[b])<th)b--;
  const pad=Math.floor(sr*.08);a=Math.max(0,a-pad);b=Math.min(len-1,b+pad*2);
  const step=sr>=44100?2:1,osr=Math.round(sr/step),n=Math.max(1,Math.floor((b-a+1)/step)),gain=peak>0?Math.min(4,.85/peak):1;
  const out=new DataView(new ArrayBuffer(44+n*2)),w=(o,s)=>{for(let i=0;i<s.length;i++)out.setUint8(o+i,s.charCodeAt(i))};
  w(0,"RIFF");out.setUint32(4,36+n*2,true);w(8,"WAVE");w(12,"fmt ");out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,osr,true);out.setUint32(28,osr*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);w(36,"data");out.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){let v=m[a+i*step]*gain;v=Math.max(-1,Math.min(1,v));out.setInt16(44+i*2,Math.round(v*32767),true)}
  return out.buffer;
}
let MR=null,mrStream=null,mrChunks=[],mrT0=0,mrRaf=0,mrAn=null,mrSrc=null,mrAuto=0;
/* El iPad necesita "play-and-record" para grabar; al terminar se vuelve a "playback" (voz con el interruptor de silencio). */
const setSession=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
async function recStart(){
  ensureAC();stopSay();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined")throw new Error("nomic");
  setSession("play-and-record");
  try{mrStream=await Promise.race([navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}),sleep(15000).then(()=>{throw new Error("timeout")})])}
  catch(e){setSession("playback");throw e}
  mrChunks=[];MR=new MediaRecorder(mrStream);MR.ondataavailable=e=>{if(e.data&&e.data.size)mrChunks.push(e.data)};MR.start();mrT0=Date.now();
  try{ensureAC();mrSrc=AC.createMediaStreamSource(mrStream);mrAn=AC.createAnalyser();mrAn.fftSize=512;mrSrc.connect(mrAn)}catch(e){mrAn=null}
  clearTimeout(mrAuto);mrAuto=setTimeout(()=>{const b=document.querySelector('[data-a="recstop"]');if(b&&MR)b.click()},15000);
}
function recMeter(){cancelAnimationFrame(mrRaf);const bar=document.getElementById("recbar"),tm=document.getElementById("rectime");if(!MR||!bar)return;let pk=0;
  if(mrAn){const d=new Uint8Array(mrAn.fftSize);mrAn.getByteTimeDomainData(d);for(const v of d){const a=Math.abs(v-128);if(a>pk)pk=a}}
  bar.style.width=Math.min(100,pk/30*100)+"%";if(tm)tm.textContent=((Date.now()-mrT0)/1000).toFixed(0)+" s";mrRaf=requestAnimationFrame(recMeter)}
function recStop(){return new Promise(res=>{clearTimeout(mrAuto);cancelAnimationFrame(mrRaf);try{if(mrSrc)mrSrc.disconnect()}catch(e){}mrSrc=null;mrAn=null;if(!MR){setSession("playback");return res(null)}const mr=MR;
  mr.onstop=async()=>{try{mrStream.getTracks().forEach(t=>t.stop())}catch(e){}setSession("playback");const blob=new Blob(mrChunks,{type:mr.mimeType||"audio/mp4"});MR=null;try{const b=await decodeAB(await blob.arrayBuffer());res(b?(audible(b)?toWav(b):"quiet"):null)}catch(e){res(null)}};try{mr.stop()}catch(e){MR=null;setSession("playback");res(null)}})}
async function playAB(ab){stopSay();const b=await decodeAB(ab.slice(0));if(!b)return;try{const s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);curSrc=s;s.start()}catch(e){}}
let recLang=null,recIdx=0,recBusy=false;
function recList(l){const spoken=new Set(allSpeech().filter(x=>x[1]===l).map(x=>String(x[0]))),seen=new Set(),out=[];const add=x=>{x=String(x);if(spoken.has(x)&&!seen.has(x)){seen.add(x);out.push(x)}};
  PRAISE[l].forEach(add);["oops","hintc","inside","hello","lvl_pass","lvl_fail","gift"].forEach(k=>add(T[k][l]));for(const k in T)if(k.startsWith("q_"))add(T[k][l]);VOZ.forEach(k=>add(T[k][l]));W.forEach(w=>add(txt(w,l)));spoken.forEach(add);return out}
function renderRec(msg){
  view="rec";recLang=recLang||S.lang;const list=recList(recLang),n=list.length,done=list.filter(x=>RECMAP.has(recLang+fnv(x))).length;recIdx=Math.max(0,Math.min(recIdx,n-1));
  const cur=list[recIdx],has=RECMAP.has(recLang+fnv(cur));
  let h=`<div class="row"><button class="ic" data-a="panelback" aria-label="${t("close")}">${IC.back}</button><h1>${t("rec_title")}</h1><span class="sp"></span>${["ca","es","en"].map(l=>`<button class="pill ${recLang===l?"on":""}" data-a="reclang" data-v="${l}">${l==="ca"?"Català":l==="es"?"Castellano":"English"}</button>`).join("")}</div>
  <div class="st panel"><div class="row"><b>${t("rec_count",{n:done,m:n})}</b><div class="bar"><i style="width:${n?100*done/n:0}%"></i></div></div>
  ${inFrame?`<div class="recframe"><b>${t("rec_frame")}</b><a class="big" href="https://jce119.github.io/club-peluches/" target="_blank" rel="noopener">${t("rec_open")}</a></div>`:""}
  <details class="code" ${done?"":"open"}><summary>${t("rec_how")}</summary><ol class="steps"><li>${t("rec_s1")}</li><li>${t("rec_s2")}</li><li>${t("rec_s3")}</li><li>${t("rec_s4")}</li></ol></details>
  <div class="recbox"><div class="pnote">${recIdx+1} / ${n}${has?" · ✓":""}</div><div class="rectext">${esc(cur)}</div>
  ${MR?`<div class="reclive"><span class="dot"></span><b>${t("rec_live")}</b><span id="rectime">0 s</span><div class="lvl"><i id="recbar"></i></div></div>`:""}<div class="row" style="justify-content:center"><button class="big ${MR?"live":""} ${inFrame?"off":""}" data-a="${MR?"recstop":"recgo"}">${MR?"■ "+t("rec_stop"):"● "+t("rec_go")}</button>${has&&!MR?`<button class="pill" data-a="recplay">▶ ${t("rec_play")}</button><button class="pill" data-a="recdel">${t("rec_del")}</button>`:""}</div>
  <div class="row" style="justify-content:center"><button class="pill" data-a="recprev">◀ ${t("rec_prev")}</button><button class="pill" data-a="recnext">${t("rec_next")} ▶</button><button class="pill" data-a="recpend">${t("rec_pend")}</button></div>
  <div class="pnote" id="recmsg">${msg?esc(msg):""}</div></div>
  <div class="pnote">${t("rec_local")}</div><div class="row">${inFrame?"":`<button class="pill" data-a="recexp">⬇︎ ${t("rec_export")}</button>`}<button class="pill" data-a="recimp">⬆︎ ${t("rec_import")}</button><input type="file" id="recfile" accept=".json,application/json" hidden></div><div class="pnote">${t("rec_share")}${inFrame?" "+t("p_iframe"):""}</div>
  <div class="reclist">${list.map((x,i)=>`<button class="recrow ${i===recIdx?"on":""}" data-a="recjump" data-v="${i}">${RECMAP.has(recLang+fnv(x))?"✓":"·"} ${esc(x)}</button>`).join("")}</div></div>`;
  app.innerHTML=h;if(MR)recMeter();
  const rf=document.getElementById("recfile");if(rf)rf.addEventListener("change",()=>{if(rf.files&&rf.files[0])recImport(rf.files[0])});
}

/* ---------- premios: confeti y carteles ---------- */
const fx=document.getElementById("fx"),fxc=fx.getContext("2d");let PT=[],raf=0;
const RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
const CONF_C=["#FF6B8B","#FFC53D","#7A5CFA","#17A398","#3B82F6","#F59F00"];
function burst(x,y,n){
  if(RM)return;if(fx.width!==innerWidth||fx.height!==innerHeight){fx.width=innerWidth;fx.height=innerHeight}
  for(let i=0;i<n;i++)PT.push({x,y,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,r:R(5,10),c:pick(CONF_C),a:Math.random()*6,va:(Math.random()-.5)*.4,life:1,star:Math.random()<.35});
  if(!raf)raf=requestAnimationFrame(stepFx);
}
function stepFx(){
  fxc.clearRect(0,0,fx.width,fx.height);PT=PT.filter(p=>p.life>0&&p.y<fx.height+40);
  for(const p of PT){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;p.life-=.013;fxc.save();fxc.globalAlpha=Math.max(0,Math.min(1,p.life*1.8));fxc.translate(p.x,p.y);fxc.rotate(p.a);fxc.fillStyle=p.c;
    if(p.star){fxc.beginPath();for(let k=0;k<10;k++){const rr=k%2?p.r*.5:p.r*1.2,an=k*Math.PI/5;fxc.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}fxc.closePath();fxc.fill()}else fxc.fillRect(-p.r,-p.r/2,p.r*2,p.r);
    fxc.restore()}
  raf=PT.length?requestAnimationFrame(stepFx):0;
}
function flo(text,cls){const d=document.createElement("div");d.className="flo "+(cls||"");d.textContent=text;document.body.appendChild(d);setTimeout(()=>d.remove(),1350)}
const me=()=>Object.assign({},S.ch,{wear:S.wearBy[kindOf(S.ch.type)],petWear:S.wearBy.p});

/* ---------- pantallas ---------- */
let view="start",curWorld="math",G=null,sessionT0=0,armK="",armT=0;
const arm=(k,b)=>{if(armK===k&&Date.now()<armT){armK="";return true}armK=k;armT=Date.now()+4000;b.textContent=t("p_sure");return false};
const worldOf=id=>Object.keys(WORLDS).find(w=>WORLDS[w].g.includes(id));
function langPills(){return ["ca","es","en"].map(l=>`<button class="pill ${S.lang===l?"on":""}" data-a="lang" data-v="${l}">${l==="ca"?"Català":l==="es"?"Castellano":"English"}</button>`).join("")}
function renderStart(){
  view="start";document.documentElement.lang=S.lang;
  let h=`<div class="row"><h1>${t("pick")}</h1><span class="sp"></span>${langPills()}</div><div class="row" style="justify-content:center;margin-bottom:10px"><label for="nm" style="font-family:var(--disp)">${t("p_name")}</label><input type="text" id="nm" maxlength="14" autocomplete="off" value="${esc(S.name)}"><button class="big" data-a="go">${t("play")}</button></div><div class="chars">`;
  CHARS.forEach(c=>{h+=`<button class="st char ${S.ch.type===c?"on":""}" data-a="char" data-v="${c}">${plush(Object.assign({},S.ch,{type:c,wear:S.wearBy[kindOf(c)],petWear:S.wearBy.p}))}<span>${t(c)}</span></button>`});
  h+="</div>";
  app.innerHTML=h;
}
const COIN='<i class="cn"></i>';
function renderHome(speak){
  view="home";G=null;
  let h=`<div class="st hero"><button data-a="start" aria-label="${t("pick")}">${plush(me())}</button><h2 class="sp">${esc(S.name?t("hello_n",{n:S.name}):t("hello"))}</h2><span class="badge">${COIN} ${S.coins}</span><span class="badge">⭐ ${totalStars()}</span>${S.streak>1&&(S.day===today()||S.day===yesterday())?`<span class="badge">🔥 ${S.streak}</span>`:""}<button class="ic" data-a="gate" aria-label="${t("p_title")}">${IC.gear}</button></div><div class="tiles">${S.day!==today()?`<button class="st tile daily" data-a="daily"><span class="gl">🎁</span>${t("daily")}</button>`:""}`;
  for(const w in WORLDS)h+=`<button class="st tile" style="background:${WORLDS[w].c}" data-a="world" data-v="${w}"><span class="gl">${WORLDS[w].gl}</span>${t(w)}</button>`;
  h+=`<button class="st tile" style="background:#fff;color:var(--ink)" data-a="shop"><span class="gl">🛍️</span>${t("shop")}</button><button class="st tile" style="background:#fff;color:var(--ink)" data-a="ward"><span class="gl">👗</span>${t("ward")}<span class="lvt" style="background:#EEF0FA">${S.own.length}/${ITEMS.length}</span></button>`;
  h+=`<button class="st tile" style="background:var(--sun);color:var(--ink)" data-a="corner"><span class="gl">🎨</span>${t("corner")}<span class="lvt" style="background:rgba(255,255,255,.5)">🌟 ${S.st.length}</span></button><button class="st tile" style="background:#fff;color:var(--ink)" data-a="paint"><span class="gl">🖍️</span>${t("paint")}<span class="lvt" style="background:#EEF0FA">${pOpen().size}/${PORD.length}</span></button></div>`;
  app.innerHTML=h;
  if(speak)say(S.day!==today()?[[t("hello"),S.lang],[t("daily_v"),S.lang]]:[[t("hello"),S.lang]]);
}
function renderWorld(w){
  view="world";curWorld=w;G=null;
  let h=`<div class="row"><button class="ic" data-a="home" aria-label="${t("home")}">${IC.back}</button><h1>${t(w)}</h1><span class="sp"></span><span class="badge">${COIN} ${S.coins}</span><span class="badge">⭐ ${totalStars()}</span></div><div class="tiles">`;
  WORLDS[w].g.forEach(id=>{h+=`<button class="st tile" style="background:${WORLDS[w].c}" data-a="map" data-v="${id}"><span class="gl">${cs(GL[id])}</span>${t(id)}<span class="lvt">${t("level")} ${Math.min(gDone(id)+1,MAXL[id])}/${MAXL[id]} · ⭐ ${gStars(id)}</span></button>`});
  app.innerHTML=h+"</div>";say([[t(w),S.lang]]);
}
const isOpen=(id,l)=>l===1||S.unlockAll||gs(id).done[l-2]>0;
function renderMap(id){
  view="map";G=null;curWorld=worldOf(id);
  const g=gs(id),n=MAXL[id],xs=[24,50,76,50];let cur=0;
  for(let l=1;l<=n;l++)if(!cur&&isOpen(id,l)&&!(g.done[l-1]>0))cur=l;
  const items=[];for(let l=1;l<=n;l++){items.push({l});if(l%4===0&&l<n)items.push({d:l/4})}
  const H=130+items.length*124,pts=items.map((_,i)=>[xs[i%4],70+i*124]).concat([[xs[items.length%4],70+items.length*124]]),end=pts[items.length];
  let h=`<div class="row"><button class="ic" data-a="world" data-v="${curWorld}" aria-label="${t("home")}">${IC.back}</button><h1>${t(id)}</h1><span class="sp"></span><span class="badge">⭐ ${gStars(id)}/${n*3}</span>${gDone(id)||g.cur?`<button class="pill" data-a="resetgame" data-v="${id}">↻ ${t("restart")}</button>`:""}</div>`;
  h+=`<div class="st mapbox"><div class="map" style="height:${H+60}px"><svg class="pth" viewBox="0 0 100 ${H+60}" preserveAspectRatio="none"><polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="${WORLDS[curWorld].c}" stroke-opacity=".45" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  items.forEach((it,i)=>{const p=pts[i];
    if(it.d){const ok=destReached(id,it.d),cl=destClaimed(id,it.d);h+=`<button class="node dest ${ok?"":"lock"} ${ok&&!cl?"cur":""}" style="left:${p[0]}%;top:${p[1]}px" data-a="dest" data-id="${id}" data-v="${it.d}" aria-label="🎁">${cl?"📖":ok?"🎁":IC.lock}</button>`;return}
    const l=it.l,st=g.done[l-1]||0,open=isOpen(id,l);
    h+=`<button class="node ${open?"":"lock"} ${l===cur?"cur":""}" id="n${l}" style="left:${p[0]}%;top:${p[1]}px;${open?"background:"+WORLDS[curWorld].c:""}" data-a="lvl" data-id="${id}" data-v="${l}" aria-label="${t("level")} ${l}">${open?l:IC.lock}${st?`<span class="rp">↻</span>`:""}${st?`<span class="ns">${[1,2,3].map(k=>`<i class="${k<=st?"f":""}">★</i>`).join("")}</span>`:""}</button>`;
    if(l===cur)h+=`<span class="mapch" style="left:calc(${p[0]}% ${p[0]>50?"- 150px":"+ 56px"});top:${p[1]-64}px">${plush(me())}</span>`});
  h+=`<span class="mapgoal ${gDone(id)===n?"won":""}" style="left:${end[0]}%;top:${end[1]}px">🏰</span>`;
  app.innerHTML=h+"</div></div>";
  const c=document.getElementById("n"+(cur||n));if(c&&c.scrollIntoView)try{c.scrollIntoView({block:"center"})}catch(e){}
}
let cTab="body",cSel=null,cMode="shop",cMsg="";
const kind=()=>kindOf(S.ch.type);
const TABIC={body:"👕",bottom:"👗",head:"👑",hair:"🎀",eyes:"👓",face:"✨",neck:"📿",wrist:"⌚",bag:"👜",feet:"👟",back:"🦋",hand:"🎈",pet:"🐶"};
const tabKind=tab=>tab==="pet"?"p":kind();
const fitItems=tab=>tab==="pet"?ITEMS.filter(i=>i.who!=="g"):ITEMS.filter(i=>i.slot===tab&&(i.who==="a"||i.who===kind()));
const modeItems=tab=>fitItems(tab).filter(i=>cMode==="shop"?!i.ex&&!S.own.includes(i.id):S.own.includes(i.id));
const tabsNow=()=>SLOTS.filter(s=>modeItems(s).length).concat(S.ch.type.startsWith("duo")&&modeItems("pet").length?["pet"]:[]);
const patSwatch=(hex,k)=>`<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="19" fill="${k?patFill(hex,k):hex}"/></svg>`;
function renderCloset(){
  view="closet";G=null;const tabs=tabsNow();if(!tabs.includes(cTab))cTab=tabs[0]||"body";
  const tk=tabKind(cTab),list=modeItems(cTab).slice().sort((a,b)=>a.price-b.price);
  const sel=cSel&&ITEM[cSel]&&list.find(i=>i.id===cSel)||null,own=sel&&S.own.includes(sel.id),worn=sel&&S.wearBy[tk][sel.slot]===sel.id,can=sel&&S.coins>=sel.price;
  const maps={g:Object.assign({},S.wearBy.g),p:Object.assign({},S.wearBy.p)};if(sel&&cMode==="shop")maps[tk][sel.slot]=sel.id;
  let h=`<div class="row"><button class="ic" data-a="home" aria-label="${t("home")}">${IC.back}</button><h1>${cMode==="shop"?"🛍️ "+t("shop"):"👗 "+t("ward")}</h1><span class="sp"></span><button class="pill" data-a="${cMode==="shop"?"ward":"shop"}">${cMode==="shop"?"👗 "+t("ward"):"🛍️ "+t("shop")}</button><span class="badge big2">${COIN} ${S.coins}</span></div>`;
  if(!tabs.length){app.innerHTML=h+`<div class="st panel"><div class="q">${t(cMode==="shop"?"sold":"wardempty")}</div></div>`;return}
  h+=`<div class="ward"><div class="st bigpl">${plush(Object.assign({},S.ch,{wear:maps[kind()],petWear:maps.p}))}<div class="buybox">`;
  if(cMsg){h+=`<div class="q">${esc(cMsg)}</div>`}
  if(!sel){if(!cMsg)h+=`<div class="q">${t("choose")}</div>`}
  else if(cMode==="shop"){h+=`<div class="iname">${esc(sel.n[S.lang])}</div><div class="price">${COIN} ${sel.price}</div><div class="pnote">${t("have",{n:S.coins})} · <b class="${can?"okc":"noc"}">${can?t("left",{n:S.coins-sel.price}):t("need",{n:sel.price-S.coins})}</b></div><button class="big ${can?"":"off"}" data-a="buy">${t("buy")}</button>`}
  else{h+=`<div class="iname">${esc(sel.n[S.lang])}</div>${sel.ex?`<span class="badge">⭐ ${t("excl")}</span>`:""}`;
    if(sel.c!=null){const hx=colHex(sel.id),pk=(S.pat[sel.id]|0);h+=`<div class="pnote">${t("color")}</div><div class="sws cols">${PAL.map((c,i)=>`<button class="sw ${(S.col[sel.id]!=null?S.col[sel.id]:sel.c)===i?"on":""}" style="background:${c}" data-a="icol" data-v="${i}" aria-label="${t("color")} ${i+1}"></button>`).join("")}</div><div class="pnote">${t("pattern")}</div><div class="sws cols">${PATK.map((_,k)=>`<button class="sw pw ${pk===k?"on":""}" data-a="ipat" data-v="${k}" aria-label="${t("pattern")} ${k+1}">${patSwatch(hx,k)}</button>`).join("")}</div>`}
    h+=`<button class="pill ${worn?"":"on"}" data-a="toggle">${worn?t("takeoff"):t("puton")}</button>`}
  h+=`</div></div><div class="st wlist">`;
  if(cMode==="ward"){h+=`<div class="row"><b>${t("outfits")}</b><span class="sp"></span><button class="pill" data-a="takeall">${t("takeall")}</button></div><div class="outfits">${[0,1,2,3].map(i=>{const o=S.outfits[i];return `<div class="ofit">${o?`<button class="ofth" data-a="ofwear" data-v="${i}" aria-label="${t("wearit")}">${plush(Object.assign({},S.ch,{wear:o[kind()]||{},petWear:o.p||{}}))}</button>`:`<div class="ofth empty">${i+1}</div>`}<button class="pill sm" data-a="ofsave" data-v="${i}">${t("savehere")}</button></div>`}).join("")}</div>`}
  h+=`<div class="tabs">${tabs.map(tb=>`<button class="tab ${tb===cTab?"on":""}" data-a="ctab" data-v="${tb}"><span>${TABIC[tb]}</span>${t("s_"+tb)}</button>`).join("")}</div><div class="items">`;
  h+=list.map(i=>{const w=S.wearBy[tk][i.slot]===i.id;return `<button class="item shopi ${cSel===i.id?"on":""} ${cMode==="shop"&&S.coins<i.price?"far":""}" data-a="citem" data-v="${i.id}" aria-label="${esc(i.n[S.lang])}">${itemSVG(i.id)}<span class="tag">${cMode==="shop"?COIN+" "+i.price:(w?"✓":(i.ex?"⭐":"&nbsp;"))}</span></button>`}).join("");
  app.innerHTML=h+"</div></div></div>";
}
let PERSIST=null;
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>p||navigator.storage.persist()).then(p=>{PERSIST=!!p}).catch(()=>{})}catch(e){}
let gateAns=0;
function renderGate(msg){
  view="gate";const a=R(6,9),b=R(6,9);gateAns=a*b;
  app.innerHTML=`<div class="row"><button class="ic" data-a="home" aria-label="${t("home")}">${IC.back}</button><h1>${t("p_title")}</h1></div><div class="st panel gate"><div class="q">${esc(t("gate_q",{a,b}))}</div>${msg?`<div class="pnote noc">${esc(msg)}</div>`:""}<div class="row" style="justify-content:center"><input id="gin" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" aria-label="${esc(t("gate_q",{a,b}))}"><button class="big" data-a="gok">${t("ok")}</button></div></div>`;
  const inp=document.getElementById("gin");if(inp){try{inp.focus()}catch(e){}inp.addEventListener("keydown",e=>{if(e.key==="Enter")checkGate()})}
}
function checkGate(){const inp=document.getElementById("gin"),v=inp?inp.value.trim():"";if(v!==""&&+v===gateAns)renderPanel();else renderGate(t("gate_bad"))}
function renderPanel(msg){
  view="panel";
  let rows="";for(const w in WORLDS)WORLDS[w].g.forEach(id=>{const g=gs(id);rows+=`<tr><td>${t(id)}</td><td>${gDone(id)}/${MAXL[id]}</td><td>${gStars(id)}</td><td>${g.tot?Math.round(100*g.ok/g.tot)+" %":"–"}</td><td>${S.tro[id]?TROPH[S.tro[id]]:"–"}</td><td>${gDone(id)||g.cur?`<button class="pill sm" data-a="resetgame" data-v="${id}" aria-label="${t("restart")}">↻</button>`:""}</td></tr>`});
  const tg=(k,a,l0,l1)=>`<div class="row"><b class="pl">${t(k)}</b><button class="pill ${S[a]?"on":""}" data-a="set" data-k="${a}" data-v="1">${l1}</button><button class="pill ${S[a]?"":"on"}" data-a="set" data-k="${a}" data-v="0">${l0}</button></div>`;
  app.innerHTML=`<div class="row"><h1>${t("p_title")}</h1><span class="sp"></span><button class="pill on" data-a="home">${t("close")}</button></div><div class="st panel">
  ${msg?`<div class="q">${esc(msg)}</div>`:""}
  <div class="row"><b class="pl">${t("p_lang")}</b>${langPills()}</div>
  ${tg("p_case","up","abc","ABC")}${tg("p_voice","voice","OFF","ON")}${tg("p_snd","snd","OFF","ON")}${tg("p_unlock","unlockAll",t("p_un0"),t("p_un1"))}
  <div class="row"><b class="pl">${t("p_per")}</b>${[10,15,20].map(m=>`<button class="pill ${S.per===m?"on":""}" data-a="per" data-v="${m}">${m}</button>`).join("")}</div>
  <div class="row"><b class="pl">${t("p_limit")}</b>${[0,10,15,20,30].map(m=>`<button class="pill ${S.limit===m?"on":""}" data-a="limit" data-v="${m}">${m?m+" min":"OFF"}</button>`).join("")}</div>
  <h2>${t("p_prog")} · ⭐ ${totalStars()} · ${COIN} ${S.coins}</h2><div class="pnote">${t("p_resetg")}</div><div class="tw"><table><tr><th></th><th>${t("p_lvl")}</th><th>⭐</th><th>${t("p_first")}</th><th>🏆</th><th></th></tr>${rows}</table></div>
  <h2>${t("p_bk")}</h2><div class="pnote">${t("p_bkh2")} ${PERSIST===true?t("p_pers1"):PERSIST===false?t("p_pers0"):""}</div>
  <div class="row">${inFrame?`<span class="pnote">${t("p_iframe")}</span>`:`<button class="pill on" data-a="expf">⬇︎ ${t("p_expf")}</button>`}<button class="pill" data-a="impf">⬆︎ ${t("p_impf")}</button><input type="file" id="bkfile" accept=".json,application/json" hidden></div>
  <details class="code"><summary>${t("p_code")}</summary><div class="pnote">${t("p_bkh")}</div><textarea id="bk" rows="3" spellcheck="false"></textarea>
  <div class="row"><button class="pill" data-a="exp">${t("p_exp")}</button><button class="pill" data-a="imp">${t("p_imp")}</button><span class="pnote" id="bkn"></span></div></details>
  <h2>${t("rec_title")}</h2><div class="pnote">${t("rec_intro")}</div><div><button class="pill on" data-a="rec">🎙️ ${t("rec_title")}</button></div></div>`;
  const bf=document.getElementById("bkfile");if(bf)bf.addEventListener("change",()=>{if(bf.files&&bf.files[0])loadBackupFile(bf.files[0])});
}
function migrate(){if(S._m17){for(const id in MAXL)S.tro[id]=Math.max(S.tro[id]|0,trOf(id));delete S._m17}if(S._m18){S.ru=REW_OLD.slice(0,S.unl);delete S._m18}S.ru=S.ru.filter(k=>REWSET.has(k));S.unl=S.ru.length;checkColl()}
function loadState(r){const o=r&&r.club==="peluches"&&r.state?r.state:r;if(!o||typeof o!=="object"||!o.ch)throw 0;S=norm(o);migrate();save();loadClips(S.lang)}
function loadBackupFile(file){const fr=new FileReader();fr.onload=()=>{try{loadState(JSON.parse(fr.result));renderPanel(t("p_loaded"))}catch(e){renderPanel(t("p_bad"))}};fr.readAsText(file)}

/* ---------- premios: sobres de pegatinas, colecciones, trofeos y regalo diario ---------- */
const today=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return today(d)};
const TROPH=["🏆","🥉","🥈","🥇","💎"],TROC=[0,25,50,100,200];
const trOf=id=>{const r=gDone(id)/MAXL[id];return r>=1?4:r>=.75?3:r>=.5?2:r>=.25?1:0};
const collOf=e=>COLL.findIndex(c=>c.s.includes(e));
function checkColl(){const out=[];COLL.forEach((c,i)=>{if(!S.cdone.includes(i)&&c.s.every(e=>S.st.includes(e))){S.cdone.push(i);if(!S.own.includes(c.x))S.own.push(c.x);S.coins+=100;out.push(i)}});return out}
/* Cada pegatina del sobre: 3 de cada 4 veces sale una que aún no tienes; las repetidas valen 5 monedas. */
function drawStickers(n){const res=[];for(let i=0;i<n;i++){const left=STICK.filter(x=>!S.st.includes(x));let e;if(left.length&&Math.random()<.75)e=pick(left);else e=pick(STICK);const isNew=!S.st.includes(e);if(isNew)S.st.push(e);else S.coins+=5;res.push({e,isNew})}const done=checkColl();save();return{res,done}}
const stCard=(r,i)=>{const ci=collOf(r.e),c=COLL[ci],have=c.s.filter(x=>S.st.includes(x)).length;return `<div class="stc ${r.isNew?"nw":"rp"}" style="animation-delay:${.15+i*.3}s"><span class="se">${r.e}</span><b>${r.isNew?t("newst"):t("repe")+" +5 "+COIN}</b><small>${esc(c.n[S.lang])} ${have}/10</small></div>`};
const collBanner=i=>{const c=COLL[i],it=ITEM[c.x];return `<div class="cdone">${itemSVG(c.x)}<span>${esc(t("coll_done",{n:it.n[S.lang]}))}<br><span class="badge">+100 ${COIN}</span></span></div>`};
let PACK=null;
function showPack(title,pk,extra,buttons,voice){
  view="pack";PACK={pk,voice};
  app.innerHTML=`<div class="st stage end"><h1>${esc(title)}</h1><button class="pack" data-a="packopen"><span class="pk">✨</span><span>${t("sobre")}</span><small>${t("sobre_tap")}</small></button>
  <div class="packres hidden" id="packres">${pk.res.map(stCard).join("")}</div><div class="stage hidden" id="packafter" style="padding:0;gap:14px">${pk.done.map(collBanner).join("")}${extra||""}<div class="row" style="justify-content:center">${buttons}</div></div></div>`;
  say(voice||[[t("sobre_v"),S.lang]]);
}
function openPack(btn){
  if(!PACK)return;const pk=PACK.pk;btn.classList.add("hidden");document.getElementById("packres").classList.remove("hidden");
  SND.win();const r=document.getElementById("packres").getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,70);
  setTimeout(()=>{const a=document.getElementById("packafter");if(a)a.classList.remove("hidden")},400+pk.res.length*300);
  const sp=[];if(pk.done.length)sp.push([t("coll_done_v"),S.lang]);else sp.push([pick(PRAISE[S.lang]),S.lang]);say(sp);PACK=null;
}
function claimDaily(){
  const td=today();if(S.day===td){renderHome(false);return}
  S.streak=S.day===yesterday()?S.streak+1:1;S.day=td;const c=20+Math.min(30,5*(S.streak-1));S.coins+=c;const pk=drawStickers(2);save();
  showPack(t("daily"),pk,`<div class="row" style="justify-content:center"><span class="badge big2">+${c} ${COIN}</span>${S.streak>1?`<span class="badge big2">🔥 ${esc(t("streak",{n:S.streak}))}</span>`:""}</div>`,`<button class="big" data-a="home">${t("cont")}</button>`,[[t("daily_v"),S.lang]]);
}

/* ---------- destinos y "Mi rincón": álbum de pegatinas y colorear ---------- */
const SCN=[
 {n:{es:"El jardín",ca:"El jardí",en:"The garden"},bg:`<defs><linearGradient id="sk0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD3FF"/><stop offset="1" stop-color="#E6F5FF"/></linearGradient></defs><rect width="400" height="300" fill="url(#sk0)"/><circle cx="340" cy="54" r="30" fill="#FFE45C"/><ellipse cx="90" cy="60" rx="40" ry="14" fill="#fff"/><ellipse cx="120" cy="52" rx="26" ry="14" fill="#fff"/><path d="M0 200Q100 160 200 196Q300 230 400 190V300H0Z" fill="#8CD17D"/><path d="M0 236Q120 214 240 240Q330 258 400 236V300H0Z" fill="#6BBF6A"/><rect x="300" y="130" width="14" height="70" fill="#8B5E3C"/><circle cx="307" cy="118" r="34" fill="#5FB878"/><path d="M20 208h120M30 196v24M60 194v26M90 194v26M120 196v24" stroke="#fff" stroke-width="5" opacity=".9"/>`},
 {n:{es:"La playa",ca:"La platja",en:"The beach"},bg:`<rect width="400" height="300" fill="#BDE7FF"/><circle cx="70" cy="60" r="28" fill="#FFE45C"/><path d="M0 150Q50 140 100 150T200 150T300 150T400 150V220H0Z" fill="#4FB3E8"/><path d="M0 170Q50 160 100 170T200 170T300 170T400 170" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M0 210Q200 186 400 210V300H0Z" fill="#F7D99A"/><path d="M330 220Q336 160 320 110" fill="none" stroke="#8B5E3C" stroke-width="9" stroke-linecap="round"/><path d="M320 112q-40 -10 -60 14M320 112q30 -26 62 -6M320 112q-10 -34 -40 -38M320 112q34 -4 46 26" fill="none" stroke="#3FA34D" stroke-width="10" stroke-linecap="round"/>`},
 {n:{es:"El espacio",ca:"L'espai",en:"Outer space"},bg:`<rect width="400" height="300" fill="#1E1A4D"/>${[[30,40],[90,120],[150,30],[220,90],[300,40],[360,130],[60,220],[180,250],[260,200],[340,260],[120,180],[380,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join("")}<circle cx="320" cy="80" r="36" fill="#F3E9C6"/><circle cx="308" cy="70" r="7" fill="#DCCFA6"/><circle cx="332" cy="96" r="5" fill="#DCCFA6"/><circle cx="90" cy="230" r="44" fill="#B78CFF"/><ellipse cx="90" cy="230" rx="74" ry="14" fill="none" stroke="#FFB347" stroke-width="6"/>`},
 {n:{es:"El fondo del mar",ca:"El fons del mar",en:"Under the sea"},bg:`<defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD0F0"/><stop offset="1" stop-color="#1F78B4"/></linearGradient></defs><rect width="400" height="300" fill="url(#sk3)"/><path d="M0 260Q200 236 400 260V300H0Z" fill="#F2D597"/>${[40,110,300,360].map(x=>`<path d="M${x} 262q-14 -30 0 -60q14 -30 0 -60" fill="none" stroke="#3FA34D" stroke-width="8" stroke-linecap="round"/>`).join("")}${[[200,80],[214,50],[190,30],[250,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/>`).join("")}`},
 {n:{es:"El castillo",ca:"El castell",en:"The castle"},bg:`<rect width="400" height="300" fill="#FFE1EC"/><path d="M0 230Q200 190 400 230V300H0Z" fill="#9BD58C"/><rect x="140" y="110" width="120" height="110" fill="#E9DDF7"/><rect x="120" y="80" width="40" height="140" fill="#D9C8F2"/><rect x="240" y="80" width="40" height="140" fill="#D9C8F2"/><path d="M116 82L140 40L164 82ZM236 82L260 40L284 82Z" fill="#B78CFF"/><path d="M180 220v-44a20 20 0 0 1 40 0v44Z" fill="#8B5E3C"/><path d="M140 110h120" stroke="#C9B6F2" stroke-width="8" stroke-dasharray="12 8"/>`},
 {n:{es:"La granja",ca:"La granja",en:"The farm"},bg:`<rect width="400" height="300" fill="#CDEBFF"/><circle cx="60" cy="50" r="26" fill="#FFE45C"/><path d="M0 190H400V300H0Z" fill="#A6D86E"/><path d="M0 230h400M0 262h400" stroke="#8CC05A" stroke-width="5"/><rect x="250" y="110" width="110" height="90" fill="#E5484D"/><path d="M240 112L305 60L370 112Z" fill="#B8323A"/><rect x="290" y="150" width="30" height="50" fill="#fff"/><path d="M290 150l30 50M320 150l-30 50" stroke="#E5484D" stroke-width="4"/><path d="M20 184h160" stroke="#fff" stroke-width="5"/>${[30,70,110,150].map(x=>`<path d="M${x} 170v28" stroke="#fff" stroke-width="5"/>`).join("")}`},
 {n:{es:"La selva",ca:"La selva",en:"The jungle"},bg:`<rect width="400" height="300" fill="#C8F1D6"/><circle cx="330" cy="58" r="28" fill="#FFE45C"/><path d="M0 222Q200 196 400 222V300H0Z" fill="#5FB878"/><path d="M0 262Q100 248 200 262T400 258V300H0Z" fill="#4FB3E8"/><path d="M110 0q12 40 0 80M180 0q-12 50 4 96M260 0q12 34 0 66" stroke="#3FA34D" stroke-width="5" fill="none" stroke-linecap="round"/>${[[48,96],[350,110]].map(([x,y])=>`<rect x="${x-8}" y="${y}" width="16" height="${226-y}" fill="#8B5E3C"/><g fill="#2FA46B"><ellipse cx="${x}" cy="${y}" rx="56" ry="18" transform="rotate(-28 ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="56" ry="18" transform="rotate(28 ${x} ${y})"/><ellipse cx="${x}" cy="${y-6}" rx="18" ry="46" fill="#3FA34D"/></g>`).join("")}<g fill="#FF6B8B"><circle cx="150" cy="214" r="7"/><circle cx="250" cy="210" r="7"/></g>`},
 {n:{es:"La ciudad",ca:"La ciutat",en:"The city"},bg:`<rect width="400" height="300" fill="#CFE8FF"/><circle cx="60" cy="50" r="24" fill="#FFE45C"/>${[[16,120,72,"#FF9DB8"],[96,78,82,"#B78CFF"],[186,140,62,"#6BB8FF"],[256,98,72,"#FFB347"],[336,128,56,"#6EE7A8"]].map(([x,y,w,c])=>{let r=`<rect x="${x}" y="${y}" width="${w}" height="${240-y}" fill="${c}"/>`;for(let yy=y+14;yy<224;yy+=28)for(let xx=x+10;xx+12<=x+w-6;xx+=22)r+=`<rect x="${xx}" y="${yy}" width="12" height="14" rx="2" fill="#FFF6C9"/>`;return r}).join("")}<rect y="240" width="400" height="60" fill="#6B7280"/><path d="M0 270H400" stroke="#fff" stroke-width="5" stroke-dasharray="24 18"/>`},
 {n:{es:"La nieve",ca:"La neu",en:"The snow"},bg:`<rect width="400" height="300" fill="#DDEEFF"/>${[[40,40],[120,70],[210,30],[300,60],[370,90],[80,120],[250,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join("")}<path d="M0 196Q100 166 200 192T400 180V300H0Z" fill="#fff"/>${[[70,200],[330,190],[280,214]].map(([x,y])=>`<rect x="${x-6}" y="${y-10}" width="12" height="22" fill="#8B5E3C"/><path d="M${x} ${y-96}L${x+34} ${y-40}H${x-34}Z M${x} ${y-70}L${x+42} ${y-8}H${x-42}Z" fill="#2FA46B"/><path d="M${x} ${y-96}L${x+14} ${y-74}H${x-14}Z" fill="#fff"/>`).join("")}`},
 {n:{es:"El circo",ca:"El circ",en:"The circus"},bg:`<rect width="400" height="300" fill="#FFF1D6"/><path d="M0 236H400V300H0Z" fill="#F2D597"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M200 62L${80+i*30} 140H${110+i*30}Z" fill="${i%2?"#fff":"#E5484D"}"/>`).join("")}${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${86+i*28.5}" y="140" width="28.500" height="96" fill="${i%2?"#E5484D":"#fff"}"/>`).join("")}<path d="M176 236V190Q200 166 224 190V236Z" fill="#7A0F3A"/><path d="M200 62V30" stroke="#2B2350" stroke-width="4"/><path d="M200 30L230 40L200 50Z" fill="#FFC53D"/><path d="M20 40Q110 70 200 40T380 40" fill="none" stroke="#2B2350" stroke-width="2"/>${[40,80,120,160,240,280,320,360].map((x,i)=>`<path d="M${x} ${48+Math.sin(i)*6}l8 18h-16z" fill="${["#FF6B8B","#FFC53D","#6BB8FF","#6EE7A8"][i%4]}"/>`).join("")}`},
 {n:{es:"El parque",ca:"El parc",en:"The park"},bg:`<rect width="400" height="300" fill="#CDEBFF"/><circle cx="340" cy="56" r="26" fill="#FFE45C"/><path d="M0 190H400V300H0Z" fill="#8CD17D"/><path d="M150 300Q190 240 240 190H270Q220 250 210 300Z" fill="#F7E3B5"/><path d="M40 190L70 90L100 190M70 90H160M130 90L160 190" fill="none" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/><path d="M100 90V150M130 90V150" stroke="#2B2350" stroke-width="2"/><rect x="94" y="148" width="42" height="8" rx="3" fill="#8B5E3C"/><rect x="300" y="200" width="80" height="10" rx="4" fill="#8B5E3C"/><path d="M308 210V232M372 210V232M300 188H380" stroke="#8B5E3C" stroke-width="6"/><rect x="250" y="110" width="12" height="80" fill="#8B5E3C"/><circle cx="256" cy="98" r="32" fill="#5FB878"/>`},
 {n:{es:"De acampada",ca:"D'acampada",en:"Camping night"},bg:`<rect width="400" height="300" fill="#1E2A5A"/>${[[30,30],[90,70],[150,25],[230,60],[300,30],[360,80],[60,130],[200,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join("")}<circle cx="320" cy="70" r="30" fill="#F3E9C6"/><circle cx="332" cy="62" r="28" fill="#1E2A5A"/><path d="M0 220Q200 196 400 220V300H0Z" fill="#2E5E3F"/><path d="M60 236L140 120L220 236Z" fill="#FF8A3D"/><path d="M140 120L140 236M120 236L140 190L160 236Z" fill="#B8541A"/><path d="M270 244l50-14M276 230l40 16" stroke="#8B5E3C" stroke-width="9" stroke-linecap="round"/><path d="M296 232Q280 210 296 186Q300 206 310 196Q322 218 306 234Z" fill="#FFC53D"/><path d="M298 232Q292 218 300 206Q306 222 304 232Z" fill="#E5484D"/>`}
];
const PG_=d=>d; // regiones para colorear
const CPG=[
 {n:{es:"La casa",ca:"La casa",en:"The house"},r:["M110 140H290V260H110Z","M90 144L200 60L310 144Z","M180 200H220V260H180Z","M126 160H166V196H126Z","M234 160H274V196H234Z","M250 70H272V110L250 96Z","M20 260H380V290H20Z","M346 60m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0","M40 260V200H52V260Z","M46 196m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0"]},
 {n:{es:"La flor",ca:"La flor",en:"The flower"},r:[...[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180,x=200+Math.cos(r)*46,y=110+Math.sin(r)*46;return `M${x.toFixed(1)} ${y.toFixed(1)}m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0`}),"M200 110m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0","M194 160H206V250H194Z","M194 210Q150 190 140 160Q180 170 194 196Z","M206 226Q250 206 262 176Q220 186 206 212Z","M150 250H250L236 292H164Z"]},
 {n:{es:"Mi perro",ca:"El meu gos",en:"My dog"},r:["M120 290Q110 190 200 180Q290 190 280 290Z","M170 290Q166 230 200 222Q234 230 230 290Z","M200 110m-70 0a70 62 0 1 0 140 0a70 62 0 1 0 -140 0","M134 80Q90 70 86 120Q100 150 134 140Z","M266 80Q310 70 314 120Q300 150 266 140Z","M200 136m-34 0a34 24 0 1 0 68 0a34 24 0 1 0 -68 0","M200 126m-10 0a10 7 0 1 0 20 0a10 7 0 1 0 -20 0","M150 176Q200 196 250 176L252 188Q200 210 148 188Z","M278 260Q330 250 320 210Q300 240 274 236Z"]},
 {n:{es:"El pez",ca:"El peix",en:"The fish"},r:["M200 150m-100 0a100 62 0 1 0 200 0a100 62 0 1 0 -200 0","M296 150L370 100V200Z","M170 92Q200 50 240 94Z","M180 208Q206 250 240 206Z","M170 92Q160 150 170 208L190 210Q180 150 190 90Z","M226 92Q216 150 226 208L246 206Q236 150 246 94Z","M140 136m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M60 70m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M80 40m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0","M40 290Q30 240 50 200Q70 240 60 290Z","M330 290Q320 250 340 220Q360 250 350 290Z"]},
 {n:{es:"El cohete",ca:"El coet",en:"The rocket"},r:["M170 90H230V230H170Z","M170 90Q200 20 230 90Z","M200 140m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0","M170 180L130 240H170Z","M230 180L270 240H230Z","M176 230H224L200 292Z","M188 230H212L200 268Z","M320 70m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0","M60 60l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z","M330 220l6 12 13 2-9 9 2 13-12-6-11 6 2-13-10-9 14-2z"]},
 {n:{es:"El arcoíris",ca:"L'arc de Sant Martí",en:"The rainbow"},r:[...[0,1,2,3,4,5].map(i=>{const R=170-i*20,r=R-20;return `M${200-R} 240A${R} ${R} 0 0 1 ${200+R} 240H${200+r}A${r} ${r} 0 0 0 ${200-r} 240Z`}),"M20 250Q20 220 50 222Q60 196 90 206Q120 200 120 236Q130 260 100 262H40Q20 262 20 250Z","M280 250Q280 220 310 222Q320 196 350 206Q380 200 380 236Q390 260 360 262H300Q280 262 280 250Z","M60 60m-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0"]},
 {n:{es:"El gato",ca:"El gat",en:"The cat"},r:["M130 290Q120 190 200 180Q280 190 270 290Z","M200 250m-40 0a40 30 0 1 0 80 0a40 30 0 1 0 -80 0","M200 120m-62 0a62 62 0 1 0 124 0a62 62 0 1 0 -124 0","M150 84L146 30L190 64Z","M250 84L254 30L210 64Z","M178 112m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M222 112m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M192 134H208L200 146Z","M268 270Q340 262 330 200Q326 180 312 190Q318 240 266 244Z","M40 60m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0"]},
 {n:{es:"La mariposa",ca:"La papallona",en:"The butterfly"},r:["M200 150Q120 30 76 108Q66 172 200 162Z","M200 150Q280 30 324 108Q334 172 200 162Z","M200 168Q110 180 118 244Q160 276 200 178Z","M200 168Q290 180 282 244Q240 276 200 178Z","M200 180m-11 0a11 66 0 1 0 22 0a11 66 0 1 0 -22 0","M200 110m-15 0a15 15 0 1 0 30 0a15 15 0 1 0 -30 0","M132 110m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0","M268 110m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0","M150 222m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M250 222m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0"]},
 {n:{es:"El coche",ca:"El cotxe",en:"The car"},r:["M60 196H340V250H60Z","M118 196L150 140H262L302 196Z","M158 150H200V192H138Z","M210 150H254L284 192H210Z","M120 252m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0","M120 252m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M280 252m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0","M280 252m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M324 206H340V224H324Z","M10 284H390V296H10Z","M350 54m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0"]},
 {n:{es:"El helado",ca:"El gelat",en:"The ice cream"},r:["M150 168H250L200 290Z","M168 150m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0","M232 150m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0","M200 106m-36 0a36 36 0 1 0 72 0a36 36 0 1 0 -72 0","M200 64m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0","M70 70l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z","M330 90l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z","M60 250m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0","M340 240m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0"]},
 {n:{es:"La tortuga",ca:"La tortuga",en:"The turtle"},r:["M0 250H400V300H0Z","M110 200Q110 110 200 110Q290 110 290 200Z","M170 165m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0","M230 165m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0","M200 135m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0","M100 200H300V216H100Z","M322 194m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0","M130 216H160V248H130Z","M240 216H270V248H240Z","M100 204L72 214L100 214Z","M50 100m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0"]},
 {n:{es:"El barco",ca:"El vaixell",en:"The boat"},r:["M0 232Q50 216 100 232T200 232T300 232T400 232V300H0Z","M90 200H310L280 240H120Z","M196 60H204V200H196Z","M204 72L290 192H204Z","M196 92L120 192H196Z","M204 60L240 70L204 80Z","M60 60m-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0","M260 60Q260 40 285 42Q295 24 320 34Q345 30 345 56Q352 74 328 76H276Q260 76 260 60Z","M150 266m-10 0a10 6 0 1 0 20 0a10 6 0 1 0 -20 0"]}
];
/* ---------- colorear: rellenar zonas o pintar a mano (dedo o Apple Pencil) ---------- */
const INK="#2B2350";
/* Los peluches del juego convertidos en dibujo de líneas: relleno blanco, contorno de tinta y sin sombras ni brillos. */
const LA_CSS=`.la *{fill:#fff!important;stroke:${INK}!important;stroke-width:2.2px!important;filter:none!important;stroke-linejoin:round}.la [opacity],.la [fill-opacity],.la [stroke-opacity]{display:none!important}`;
const chLA=(type,x,y,h)=>{const w=h*248/304;return `<g class="la">`+plush({type,wear:{},petWear:{}}).replace('<svg class="" viewBox=',`<svg x="${(x-w/2).toFixed(1)}" y="${(y-h*.96).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" viewBox=`)+`</g>`};
const f1=n=>+n.toFixed(1);
const LA={
 frame:()=>`<rect x="1" y="1" width="398" height="298" fill="none"/>`,
 sun:(x,y,r)=>[...Array(10)].map((_,k)=>{const a=k*Math.PI/5;return `<line x1="${f1(x+Math.cos(a)*(r+5))}" y1="${f1(y+Math.sin(a)*(r+5))}" x2="${f1(x+Math.cos(a)*(r+16))}" y2="${f1(y+Math.sin(a)*(r+16))}"/>`}).join("")+`<circle cx="${x}" cy="${y}" r="${r}"/>`,
 cloud:(x,y,s=1)=>`<path d="M${x} ${y}q${-4*s} ${-16*s} ${14*s} ${-16*s}q${6*s} ${-14*s} ${24*s} ${-8*s}q${14*s} ${-8*s} ${24*s} ${6*s}q${14*s} ${2*s} ${10*s} ${18*s}z"/>`,
 pine:(x,y,h,snow)=>`<rect x="${f1(x-h*.06)}" y="${f1(y-h*.2)}" width="${f1(h*.12)}" height="${f1(h*.2)}"/>`+[[.72,.18,.38],[.88,.42,.3],[1,.62,.22]].map(([t,b,w])=>`<path d="M${x} ${f1(y-h*t)}L${f1(x+h*w)} ${f1(y-h*b)}H${f1(x-h*w)}Z"/>`).join("")+(snow?`<path d="M${x} ${f1(y-h)}L${f1(x+h*.09)} ${f1(y-h*.84)}L${f1(x+h*.03)} ${f1(y-h*.87)}L${x} ${f1(y-h*.82)}L${f1(x-h*.04)} ${f1(y-h*.87)}L${f1(x-h*.09)} ${f1(y-h*.84)}Z"/>`:""),
 tree:(x,y,h)=>`<path d="M${f1(x-h*.07)} ${y}L${f1(x-h*.05)} ${f1(y-h*.5)}H${f1(x+h*.05)}L${f1(x+h*.07)} ${y}Z"/><circle cx="${f1(x-h*.2)}" cy="${f1(y-h*.55)}" r="${f1(h*.22)}"/><circle cx="${f1(x+h*.2)}" cy="${f1(y-h*.55)}" r="${f1(h*.22)}"/><circle cx="${x}" cy="${f1(y-h*.72)}" r="${f1(h*.28)}"/>`,
 flower:(x,y,s=1)=>`<path d="M${x} ${y}V${f1(y-30*s)}" fill="none"/><ellipse cx="${f1(x+7*s)}" cy="${f1(y-12*s)}" rx="${f1(7*s)}" ry="${f1(3.5*s)}" transform="rotate(-30 ${f1(x+7*s)} ${f1(y-12*s)})"/>`+[...Array(6)].map((_,k)=>{const a=k*Math.PI/3;return `<circle cx="${f1(x+Math.cos(a)*8*s)}" cy="${f1(y-30*s+Math.sin(a)*8*s)}" r="${f1(6.5*s)}"/>`}).join("")+`<circle cx="${x}" cy="${f1(y-30*s)}" r="${f1(5.5*s)}"/>`,
 grass:(x,y)=>`<path d="M${x} ${y}l3 -9M${x+5} ${y}v-11M${x+10} ${y}l-3 -9" fill="none"/>`,
 star:(x,y,r)=>`<path d="${[...Array(10)].map((_,k)=>{const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;return (k?"L":"M")+f1(x+Math.cos(a)*rr)+" "+f1(y+Math.sin(a)*rr)}).join("")}Z"/>`,
 bfly:(x,y,s=1)=>`<ellipse cx="${f1(x-8*s)}" cy="${f1(y-6*s)}" rx="${f1(9*s)}" ry="${f1(7*s)}"/><ellipse cx="${f1(x+8*s)}" cy="${f1(y-6*s)}" rx="${f1(9*s)}" ry="${f1(7*s)}"/><ellipse cx="${f1(x-6*s)}" cy="${f1(y+6*s)}" rx="${f1(6*s)}" ry="${f1(5*s)}"/><ellipse cx="${f1(x+6*s)}" cy="${f1(y+6*s)}" rx="${f1(6*s)}" ry="${f1(5*s)}"/><ellipse cx="${x}" cy="${y}" rx="${f1(2.5*s)}" ry="${f1(11*s)}"/><path d="M${f1(x-1*s)} ${f1(y-10*s)}l-5 -8M${f1(x+1*s)} ${f1(y-10*s)}l5 -8" fill="none"/>`,
 mush:(x,y,s=1)=>`<rect x="${f1(x-6*s)}" y="${f1(y-18*s)}" width="${f1(12*s)}" height="${f1(18*s)}" rx="${f1(3*s)}"/><path d="M${f1(x-20*s)} ${f1(y-15*s)}Q${x} ${f1(y-46*s)} ${f1(x+20*s)} ${f1(y-15*s)}Z"/><circle cx="${f1(x-8*s)}" cy="${f1(y-24*s)}" r="${f1(3.5*s)}"/><circle cx="${f1(x+7*s)}" cy="${f1(y-28*s)}" r="${f1(4*s)}"/>`,
 bush:(x,y,s=1)=>`<path d="M${f1(x-30*s)} ${y}q${-4*s} ${-18*s} ${12*s} ${-20*s}q${4*s} ${-16*s} ${20*s} ${-12*s}q${14*s} ${-10*s} ${24*s} ${4*s}q${12*s} ${4*s} ${4*s} ${28*s}z"/>`,
 flake:(x,y,r)=>`<path d="M${x-r} ${y}H${x+r}M${x} ${y-r}V${y+r}M${f1(x-r*.7)} ${f1(y-r*.7)}L${f1(x+r*.7)} ${f1(y+r*.7)}M${f1(x+r*.7)} ${f1(y-r*.7)}L${f1(x-r*.7)} ${f1(y+r*.7)}" fill="none"/>`,
 bird:(x,y,s=1)=>`<path d="M${x} ${y}q${6*s} ${-7*s} ${12*s} 0q${6*s} ${-7*s} ${12*s} 0" fill="none"/>`
};
CPG.push(
 {n:{es:"La montaña",ca:"La muntanya",en:"The mountain"},art:()=>LA.sun(345,52,18)+LA.cloud(40,70)+LA.cloud(190,45,.8)+LA.bird(240,80)+LA.bird(270,70,.8)+
  `<path d="M-5 232L110 70L210 190L290 90L405 232Z"/><path d="M110 70L139 105L126 98L116 108L104 99L85 105Z"/><path d="M290 90L314 120L302 113L292 123L280 114L266 120Z"/>`+
  `<path d="M0 220Q100 200 200 215T400 210V300H0Z"/><path d="M168 300Q188 258 230 222L246 222Q214 262 214 300Z"/>`+LA.pine(40,246,74)+LA.pine(76,254,56)+LA.pine(362,248,78)+LA.pine(330,262,52)+
  LA.flower(118,284,.8)+LA.flower(292,288,.8)+LA.grass(140,292)+LA.grass(262,294)+chLA("duoL",268,294,150)+LA.frame()},
 {n:{es:"El parque",ca:"El parc",en:"The park"},art:()=>LA.sun(60,50,18)+LA.cloud(150,55)+LA.cloud(300,40,.7)+
  `<path d="M0 205Q200 185 400 205V300H0Z"/><path d="M150 300Q170 250 215 198H238Q200 250 196 300Z"/>`+
  `<path d="M262 205L282 118L302 205M282 118H352M332 118L352 205" fill="none"/><path d="M300 120V172M322 120V172" fill="none"/><rect x="294" y="170" width="34" height="8" rx="3"/>`+
  LA.tree(52,212,150)+`<ellipse cx="368" cy="96" rx="15" ry="19"/><path d="M368 115Q362 140 372 170" fill="none"/>`+
  `<rect x="18" y="236" width="104" height="10" rx="4"/><rect x="18" y="214" width="104" height="9" rx="4"/><path d="M28 246V270M112 246V270M30 223V236M110 223V236" fill="none"/>`+
  LA.flower(140,282,.7)+LA.flower(380,276,.8)+LA.grass(250,290)+chLA("duoP",290,294,140)+LA.frame()},
 {n:{es:"La playa",ca:"La platja",en:"The beach"},art:()=>LA.sun(62,52,20)+LA.cloud(180,50,.8)+LA.bird(270,60)+LA.bird(300,48,.7)+
  `<path d="M0 160H400V214Q300 204 200 214T0 212Z"/><path d="M30 180q15 -8 30 0t30 0M140 172q15 -8 30 0t30 0M250 186q15 -8 30 0t30 0" fill="none"/>`+
  `<path d="M300 150H372L362 160H310Z"/><path d="M332 150V100M334 104L364 146H334Z M330 108L306 146H330Z"/>`+
  `<path d="M0 212Q100 204 200 214T400 207V300H0Z"/>`+
  `<path d="M75 140V268" fill="none"/><path d="M20 158Q75 104 130 158Q112 148 94 158Q75 148 56 158Q38 148 20 158Z"/>`+
  `<rect x="20" y="262" width="104" height="22" rx="4"/><path d="M40 262V284M60 262V284M80 262V284M100 262V284" fill="none"/>`+
  `<rect x="300" y="252" width="64" height="32"/><rect x="292" y="232" width="20" height="52"/><rect x="352" y="232" width="20" height="52"/><rect x="320" y="222" width="24" height="30"/><path d="M332 222V204L346 209L332 214" fill="none"/>`+
  `<path d="M262 268L270 290H290L298 268Z"/><path d="M262 268Q280 254 298 268" fill="none"/>`+LA.star(150,284,9)+`<path d="M236 290q6 -12 12 0z"/>`+chLA("duoL",196,294,142)+LA.frame()},
 {n:{es:"La nieve",ca:"La neu",en:"The snow"},art:()=>LA.cloud(60,55)+LA.cloud(280,40,.8)+[[30,110],[140,40],[200,90],[360,100],[110,140],[250,130],[380,40]].map(([x,y])=>LA.flake(x,y,6)).join("")+
  `<path d="M0 190Q120 150 240 185T400 175V300H0Z"/>`+LA.pine(40,200,90,1)+LA.pine(90,186,70,1)+LA.pine(372,196,96,1)+
  `<path d="M0 240Q150 222 300 245T400 238V300H0Z"/>`+
  `<circle cx="318" cy="262" r="26"/><circle cx="318" cy="222" r="19"/><circle cx="318" cy="192" r="14"/><rect x="306" y="166" width="24" height="14"/><rect x="300" y="178" width="36" height="5"/><path d="M318 194l14 3l-14 3z"/><circle cx="313" cy="188" r="2"/><circle cx="323" cy="188" r="2"/><path d="M300 222L276 206M336 222L360 204" fill="none"/><path d="M304 204Q318 212 332 204L332 212Q318 220 304 212Z"/>`+
  chLA("dogP",102,296,92)+chLA("girlP",192,296,150)+LA.frame()},
 {n:{es:"El bosque",ca:"El bosc",en:"The forest"},art:()=>LA.sun(200,40,14)+LA.bird(250,64)+
  `<path d="M0 232Q200 214 400 234V300H0Z"/>`+LA.tree(40,236,190)+LA.tree(128,226,140)+LA.tree(300,230,160)+LA.tree(372,242,200)+
  LA.bush(200,246)+LA.bush(255,250,.8)+LA.mush(84,284)+LA.mush(338,288,.9)+LA.mush(360,292,.6)+LA.flower(150,290,.6)+LA.grass(30,292)+LA.grass(280,296)+
  chLA("dogL",208,296,128)+LA.frame()},
 {n:{es:"El jardín de flores",ca:"El jardí de flors",en:"The flower garden"},art:()=>LA.sun(350,48,18)+LA.cloud(70,55)+LA.bfly(120,110)+LA.bfly(300,120,.8)+
  `<path d="M0 222H400V300H0Z"/>`+[...Array(14)].map((_,k)=>`<path d="M${k*30+4} 222V180L${k*30+14} 170L${k*30+24} 180V222Z"/>`).join("")+`<rect x="0" y="188" width="400" height="8"/><rect x="0" y="206" width="400" height="8"/>`+
  [[30,282,1.3],[78,266,1.1],[330,280,1.3],[372,262,1],[130,290,.9],[280,292,.9]].map(([x,y,s])=>LA.flower(x,y,s)).join("")+
  `<path d="M92 258H130L126 290H96Z"/><path d="M130 266L150 254L152 258L132 272Z" /><path d="M94 258Q111 236 128 258" fill="none"/>`+chLA("girlL",212,296,160)+LA.frame()},
 {n:{es:"De acampada",ca:"D'acampada",en:"Camping night"},art:()=>`<path d="M330 36A26 26 0 1 0 352 78A22 22 0 1 1 330 36Z"/>`+[[40,40,7],[100,70,5],[170,30,8],[230,60,5],[280,30,6],[60,110,5],[390,110,6]].map(([x,y,r])=>LA.star(x,y,r)).join("")+
  `<path d="M0 220Q200 200 400 222V300H0Z"/>`+LA.pine(30,226,110)+LA.pine(78,214,80)+LA.pine(376,230,120)+
  `<path d="M90 274L170 140L250 274Z"/><path d="M170 140L170 274M150 274L170 214L190 274Z"/>`+
  `<path d="M300 286L350 270M306 270L346 288" fill="none"/><path d="M326 278Q306 252 324 222Q330 244 340 234Q352 258 334 280Z"/><path d="M326 278Q320 262 328 250Q334 266 332 278Z"/>`+
  chLA("duoP",250,298,118)+LA.frame()},
 {n:{es:"En el espacio",ca:"A l'espai",en:"In space"},art:()=>`<path d="M24 82Q70 60 122 66" fill="none"/><circle cx="72" cy="70" r="36"/><path d="M22 80Q20 90 34 92Q72 92 116 76Q128 70 122 64Q118 74 76 82Q40 88 30 84Z"/>`+[[180,40,8],[250,70,6],[150,110,5],[320,40,7],[370,120,5],[220,130,6]].map(([x,y,r])=>LA.star(x,y,r)).join("")+
  `<path d="M0 236Q200 206 400 236V300H0Z"/><ellipse cx="70" cy="262" rx="22" ry="7"/><ellipse cx="350" cy="270" rx="26" ry="8"/><ellipse cx="290" cy="290" rx="14" ry="5"/>`+
  `<path d="M330 120Q348 150 348 196H312Q312 150 330 120Z"/><circle cx="330" cy="160" r="9"/><path d="M312 180L298 206H312Z M348 180L362 206H348Z"/><path d="M318 196H342L336 212Q330 222 324 212Z"/>`+
  chLA("duoP",178,296,146)+LA.frame()}
);
/* ---------- Pintar: dibujos libres para colorear (estilo kawaii, zonas grandes y cerradas) ---------- */
const KW={
 eye:(x,y,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" r="${f1(r*.38)}" fill="#fff" stroke="none"/>`,
 shut:(x,y,w=9)=>`<path d="M${x-w} ${y}Q${x} ${f1(y-w*1.1)} ${x+w} ${y}" fill="none"/>`,
 lash:(x,y,w=9)=>`<path d="M${x-w} ${y}Q${x} ${f1(y+w*1.1)} ${x+w} ${y}M${x-w} ${y}l-5 -3M${f1(x-w*.3)} ${f1(y+w*.7)}l-2 5M${f1(x+w*.4)} ${f1(y+w*.65)}l2 5" fill="none"/>`,
 blush:(x,y,s=1)=>`<ellipse cx="${x}" cy="${y}" rx="${f1(8*s)}" ry="${f1(4.5*s)}"/>`,
 smile:(x,y,w=7)=>`<path d="M${x-w} ${y}Q${x} ${y+w} ${x+w} ${y}" fill="none"/>`,
 mouth:(x,y,w=7)=>`<path d="M${x-w} ${y}Q${x} ${f1(y+w*1.4)} ${x+w} ${y}Z"/>`,
 heart:(x,y,s=1)=>`<path d="M${x} ${f1(y+9*s)}C${f1(x-16*s)} ${f1(y-2*s)} ${f1(x-8*s)} ${f1(y-14*s)} ${x} ${f1(y-5*s)}C${f1(x+8*s)} ${f1(y-14*s)} ${f1(x+16*s)} ${f1(y-2*s)} ${x} ${f1(y+9*s)}Z"/>`,
 dots:(pts)=>pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r||3}"/>`).join(""),
 ground:(y=262)=>`<path d="M0 ${y}Q100 ${y-10} 200 ${y}T400 ${y-4}V300H0Z"/>`,
 gift:(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect x="${f1(x+w/2-5)}" y="${y}" width="10" height="${h}"/><path d="M${f1(x+w/2)} ${y}C${f1(x+w/2-22)} ${y-18} ${f1(x+w/2-26)} ${y+4} ${f1(x+w/2)} ${y}C${f1(x+w/2+22)} ${y-18} ${f1(x+w/2+26)} ${y+4} ${f1(x+w/2)} ${y}Z"/>`
};
const DCAT=[{k:"fan",n:{es:"Unicornios y fantasía",ca:"Unicorns i fantasia",en:"Unicorns and magic"}},{k:"ani",n:{es:"Animales",ca:"Animals",en:"Animals"}},{k:"nav",n:{es:"Navidad",ca:"Nadal",en:"Christmas"}},{k:"cas",n:{es:"Paseos, casas y dulces",ca:"Passejades, cases i llaminadures",en:"Trips, houses and sweets"}}];
const DIB=[
 {c:"fan",n:{es:"Unicornio",ca:"Unicorn",en:"Unicorn"},art:()=>
  LA.star(58,58,16)+LA.star(340,46,12)+LA.star(352,226,11)+LA.star(46,214,12)+KW.heart(86,138,1.1)+KW.heart(318,126,.9)+KW.dots([[110,60],[300,80],[360,150],[40,150],[96,250],[320,270]])+
  `<path d="M156 210Q150 258 140 300H272Q264 258 254 214Z"/>`+
  `<path d="M170 104Q122 88 112 128Q86 142 100 172Q80 196 104 214Q96 246 128 248Q150 264 168 238Q150 200 152 160Q152 128 170 104Z"/><path d="M120 140Q132 162 128 192M110 204Q128 212 142 234" fill="none"/>`+
  `<path d="M160 116Q148 70 172 82Q184 98 180 114Z"/><path d="M232 110Q240 66 256 84Q258 102 248 118Z"/>`+
  `<ellipse cx="205" cy="160" rx="72" ry="66"/><path d="M196 98L210 34L224 96Z"/><path d="M199 84L221 78M203 68L218 63M206 52L215 49" fill="none"/>`+
  `<path d="M168 112Q180 88 198 104Q210 86 224 104Q240 92 244 116Q224 126 206 118Q188 128 168 112Z"/>`+
  `<ellipse cx="216" cy="196" rx="46" ry="28"/><ellipse cx="202" cy="190" rx="4" ry="6"/><ellipse cx="230" cy="190" rx="4" ry="6"/>`+KW.smile(216,206,8)+KW.lash(178,152,10)+KW.lash(242,150,10)+KW.blush(172,174)+KW.blush(258,170)},
 {c:"fan",n:{es:"Unicornio y arcoíris",ca:"Unicorn i arc de Sant Martí",en:"Unicorn and rainbow"},art:()=>
  [150,132,114,96].map(r=>`<path d="M${200-r} 250A${r} ${r} 0 0 1 ${200+r} 250H${200+r-18}A${r-18} ${r-18} 0 0 0 ${200-r+18} 250Z"/>`).join("")+LA.cloud(14,262,1.4)+LA.cloud(330,262,1.4)+LA.star(40,60,12)+LA.star(360,70,10)+
  KW.ground(270)+LA.flower(70,292,.7)+LA.flower(340,294,.7)+
  `<path d="M128 176Q92 168 96 196Q80 214 104 226Q100 246 124 238" fill="none" stroke-width="16" stroke-linecap="round"/><path d="M128 176Q92 168 96 196Q80 214 104 226Q100 246 124 238" fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/>`+
  [148,170,212,234].map((x,k)=>`<rect x="${x}" y="212" width="17" height="54" rx="8"/><rect x="${x}" y="254" width="17" height="12" rx="3"/>`).join("")+
  `<ellipse cx="192" cy="200" rx="66" ry="38"/><path d="M234 180Q244 140 262 126L292 150Q268 168 258 200Z"/>`+
  `<path d="M262 114Q258 92 272 96Q276 106 272 116Z"/><ellipse cx="308" cy="152" rx="20" ry="15"/><ellipse cx="316" cy="148" rx="2.500" ry="3.500"/><circle cx="282" cy="132" r="30"/><path d="M276 104L290 64L298 106Z"/><path d="M279 94L294 90M283 82L295 79" fill="none"/>`+
  `<path d="M296 150Q306 160 318 154" fill="none"/>`+KW.shut(278,128,7)+KW.blush(272,144,.8)+
  `<path d="M264 108Q246 110 246 128Q232 136 242 152Q232 168 248 176Q252 158 258 146Q256 124 270 112Z"/>`},
 {c:"fan",n:{es:"Castillo de princesa",ca:"Castell de princesa",en:"Princess castle"},art:()=>
  LA.cloud(40,60)+LA.cloud(300,48,.9)+LA.sun(360,36,14)+KW.ground(266)+
  `<rect x="110" y="130" width="180" height="136"/>`+[110,130,150,170,190,210,230,250,270].map(x=>`<rect x="${x}" y="118" width="12" height="14"/>`).join("")+
  `<rect x="70" y="100" width="56" height="166"/><path d="M62 104L98 40L134 104Z"/><rect x="274" y="100" width="56" height="166"/><path d="M266 104L302 40L338 104Z"/>`+
  `<rect x="172" y="70" width="56" height="70"/><path d="M164 74L200 16L236 74Z"/><path d="M98 40V22L118 28L98 34M302 40V22L322 28L302 34M200 16V0" fill="none"/>`+
  `<path d="M176 266V222Q200 194 224 222V266Z"/><path d="M200 204V266" fill="none"/><circle cx="192" cy="244" r="2.500"/><circle cx="208" cy="244" r="2.500"/>`+
  `<path d="M90 150V134Q98 124 106 134V150Z"/><path d="M294 150V134Q302 124 310 134V150Z"/><path d="M190 110V96Q200 86 210 96V110Z"/>`+KW.heart(140,180,.9)+KW.heart(260,180,.9)+
  LA.flower(40,292,.8)+LA.flower(360,292,.8)+`<path d="M176 266Q170 284 150 300H250Q230 284 224 266Z"/>`},
 {c:"fan",n:{es:"Hada",ca:"Fada",en:"Fairy"},art:()=>
  LA.star(60,60,12)+LA.star(330,50,14)+LA.star(350,200,10)+KW.dots([[90,110],[320,120],[60,230],[340,260]])+KW.ground(272)+LA.mush(70,290,1.1)+LA.mush(340,292,.9)+LA.flower(110,292,.6)+
  `<path d="M200 140Q140 60 108 110Q96 160 196 164Z"/><path d="M200 140Q260 60 292 110Q304 160 204 164Z"/><path d="M198 160Q130 170 134 222Q154 246 198 176Z"/><path d="M202 160Q270 170 266 222Q246 246 202 176Z"/>`+
  `<path d="M140 100Q160 96 170 124M260 100Q240 96 230 124" fill="none"/>`+
  chLA("girlL",200,292,190)+`<path d="M262 190L292 134" fill="none"/>`+LA.star(294,128,13)},
 {c:"ani",n:{es:"Gatito y ovillo",ca:"Gatet i cabdell",en:"Kitten and yarn"},art:()=>
  KW.ground(264)+KW.heart(60,70)+KW.heart(340,60,.8)+KW.dots([[100,40],[300,110],[40,140]])+
  `<path d="M234 236Q300 240 300 200Q300 176 284 180Q290 214 240 214Z"/>`+
  `<path d="M150 266Q140 196 200 188Q260 196 250 266Z"/><ellipse cx="200" cy="240" rx="28" ry="22"/>`+
  `<path d="M140 120L136 62L176 92Z"/><path d="M260 120L264 62L224 92Z"/><path d="M146 108L146 80L166 96Z M254 108L254 80L234 96Z"/>`+
  `<ellipse cx="200" cy="140" rx="74" ry="62"/>`+KW.eye(174,136,9)+KW.eye(226,136,9)+`<path d="M194 154H206L200 162Z"/><path d="M200 162Q194 170 188 166M200 162Q206 170 212 166" fill="none"/>`+KW.blush(160,160)+KW.blush(240,160)+
  `<path d="M128 150H96M128 160L98 170M272 150H304M272 160L302 170" fill="none"/><ellipse cx="176" cy="264" rx="18" ry="10"/><ellipse cx="224" cy="264" rx="18" ry="10"/>`+
  `<circle cx="80" cy="232" r="38"/><path d="M50 210Q80 236 112 220M46 238Q80 256 116 238M58 262Q78 236 100 264M84 196Q66 230 76 268" fill="none"/><path d="M112 248Q140 270 160 262" fill="none"/>`},
 {c:"ani",n:{es:"Perrito y hueso",ca:"Gosset i os",en:"Puppy and bone"},art:()=>
  KW.ground(262)+LA.cloud(40,60)+LA.cloud(320,50,.8)+LA.sun(360,36,12)+
  `<path d="M146 270Q130 190 200 182Q270 190 254 270Z"/><ellipse cx="166" cy="270" rx="22" ry="12"/><ellipse cx="234" cy="270" rx="22" ry="12"/>`+
  `<path d="M140 92Q96 96 100 160Q108 184 132 168Q140 130 150 108Z"/><path d="M260 92Q304 96 300 160Q292 184 268 168Q260 130 250 108Z"/>`+
  `<ellipse cx="200" cy="134" rx="68" ry="58"/><ellipse cx="200" cy="162" rx="34" ry="24"/><ellipse cx="200" cy="150" rx="12" ry="8" fill="${INK}"/>`+KW.eye(174,124,8)+KW.eye(226,124,8)+KW.mouth(200,170,8)+KW.blush(156,150)+KW.blush(244,150)+
  `<path d="M234 106Q244 96 254 108Q250 122 238 122Z"/>`+
  `<path d="M60 240h60a10 10 0 1 1 8 14a10 10 0 1 1 -8 14h-60a10 10 0 1 1 -8 -14a10 10 0 1 1 8 -14Z"/>`+
  `<path d="M290 248H360L352 278H298Z"/><path d="M286 248H364" fill="none"/>`},
 {c:"ani",n:{es:"Conejito y zanahoria",ca:"Conillet i pastanaga",en:"Bunny and carrot"},art:()=>
  KW.ground(266)+LA.flower(40,290,.9)+LA.flower(80,292,.7)+LA.flower(350,290,.9)+LA.bfly(330,80,.9)+LA.cloud(40,50)+
  `<path d="M168 104Q140 20 166 18Q190 22 188 100Z"/><path d="M172 92Q160 40 170 34Q180 40 180 92Z"/><path d="M232 104Q260 20 234 18Q210 22 212 100Z"/><path d="M228 92Q240 40 230 34Q220 40 220 92Z"/>`+
  `<path d="M150 270Q136 196 200 186Q264 196 250 270Z"/><ellipse cx="200" cy="244" rx="30" ry="22"/>`+
  `<ellipse cx="200" cy="136" rx="64" ry="54"/>`+KW.eye(178,130,8)+KW.eye(222,130,8)+`<path d="M194 148Q200 154 206 148Q200 144 194 148Z"/><path d="M200 152V158M200 158Q194 164 188 160M200 158Q206 164 212 160" fill="none"/><rect x="194" y="160" width="12" height="8" rx="2"/>`+KW.blush(162,154)+KW.blush(238,154)+
  `<ellipse cx="262" cy="128" rx="6" ry="16" transform="rotate(-25 262 128)"/><ellipse cx="274" cy="124" rx="6" ry="18"/><ellipse cx="286" cy="128" rx="6" ry="16" transform="rotate(25 286 128)"/><path d="M262 150Q274 138 288 150L276 236Q260 180 262 150Z"/><path d="M266 168L280 166M268 186L280 184M270 206L279 204" fill="none"/>`+
  `<ellipse cx="264" cy="196" rx="15" ry="11"/><ellipse cx="172" cy="272" rx="20" ry="10"/><ellipse cx="228" cy="272" rx="20" ry="10"/>`},
 {c:"ani",n:{es:"Osito con globo",ca:"Osset amb globus",en:"Teddy with a balloon"},art:()=>
  KW.ground(266)+LA.cloud(40,90)+LA.star(60,40,10)+LA.star(110,150,7)+
  `<path d="M300 50C270 20 260 70 300 100C340 70 330 20 300 50Z"/><path d="M296 100L304 100L300 108Z"/><path d="M300 108Q290 150 250 196" fill="none"/>`+
  `<circle cx="146" cy="82" r="22"/><circle cx="146" cy="82" r="11"/><circle cx="254" cy="82" r="22"/><circle cx="254" cy="82" r="11"/>`+
  `<path d="M144 272Q126 196 200 186Q274 196 256 272Z"/><ellipse cx="200" cy="240" rx="32" ry="26"/><ellipse cx="128" cy="230" rx="18" ry="30" transform="rotate(20 128 230)"/><ellipse cx="256" cy="200" rx="16" ry="26" transform="rotate(-40 256 200)"/>`+
  `<ellipse cx="200" cy="128" rx="68" ry="58"/><ellipse cx="200" cy="152" rx="30" ry="22"/><ellipse cx="200" cy="142" rx="10" ry="7" fill="${INK}"/>`+KW.eye(176,118,8)+KW.eye(224,118,8)+KW.smile(200,156,9)+KW.blush(156,144)+KW.blush(244,144)+
  `<ellipse cx="166" cy="274" rx="24" ry="12"/><ellipse cx="234" cy="274" rx="24" ry="12"/><ellipse cx="166" cy="274" rx="10" ry="6"/><ellipse cx="234" cy="274" rx="10" ry="6"/>`},
 {c:"ani",n:{es:"Medusa y peces",ca:"Medusa i peixos",en:"Jellyfish and fish"},art:()=>
  `<path d="M0 270Q60 258 120 270T240 268T400 266V300H0Z"/>`+[30,370,330].map((x,k)=>`<path d="M${x} 272Q${x-14} 240 ${x} 210Q${x+14} 180 ${x} 150" fill="none" stroke-width="7"/><path d="M${x} 272Q${x-14} 240 ${x} 210Q${x+14} 180 ${x} 150" fill="none" stroke="#fff" stroke-width="2.500"/>`).join("")+
  KW.dots([[96,60,7],[110,36,5],[300,40,6],[286,90,4],[60,140,5]])+
  [[140,262,-20],[170,270,-8],[200,272,0],[230,270,8],[260,262,20]].map(([x,y])=>`<path d="M${x-12} 180Q${x-18} ${y-30} ${x-6} ${y}Q${x+10} ${y+6} ${x+8} ${y-14}Q${x+4} ${y-40} ${x+12} 180Z"/>`).join("")+
  `<path d="M132 184Q120 70 200 64Q280 70 268 184Z"/>`+KW.eye(176,140,10)+KW.eye(224,140,10)+KW.smile(200,166,10)+KW.blush(156,164)+KW.blush(244,164)+KW.dots([[170,96,6],[230,90,5],[200,84,4]])+
  `<path d="M60 210Q80 186 106 206Q80 226 60 210Z"/><path d="M60 210L44 198V222Z"/><circle cx="92" cy="205" r="3" fill="${INK}"/>`+
  `<path d="M300 140Q324 116 352 136Q324 160 300 140Z"/><path d="M352 136L368 124V150Z"/><circle cx="314" cy="135" r="3" fill="${INK}"/><path d="M324 128V146" fill="none"/>`},
 {c:"ani",n:{es:"Mariposa",ca:"Papallona",en:"Butterfly"},art:()=>
  LA.flower(50,290,1.1)+LA.flower(350,290,1.1)+LA.flower(90,294,.7)+LA.flower(310,294,.7)+
  `<path d="M196 130Q130 20 70 60Q40 110 90 150Q130 170 196 150Z"/><path d="M204 130Q270 20 330 60Q360 110 310 150Q270 170 204 150Z"/>`+
  `<path d="M196 160Q110 160 100 214Q110 262 160 240Q186 222 198 176Z"/><path d="M204 160Q290 160 300 214Q290 262 240 240Q214 222 202 176Z"/>`+
  `<circle cx="120" cy="96" r="22"/><circle cx="280" cy="96" r="22"/><circle cx="150" cy="130" r="10"/><circle cx="250" cy="130" r="10"/><circle cx="140" cy="210" r="16"/><circle cx="260" cy="210" r="16"/><circle cx="92" cy="72" r="7"/><circle cx="308" cy="72" r="7"/>`+
  `<ellipse cx="200" cy="170" rx="12" ry="70"/><circle cx="200" cy="96" r="20"/>`+KW.eye(193,94,4)+KW.eye(207,94,4)+KW.smile(200,103,5)+
  `<path d="M194 78Q180 50 166 44M206 78Q220 50 234 44" fill="none"/><circle cx="164" cy="42" r="6"/><circle cx="236" cy="42" r="6"/>`},
 {c:"ani",n:{es:"Dinosaurio",ca:"Dinosaure",en:"Dinosaur"},art:()=>
  KW.ground(262)+LA.cloud(40,60)+LA.sun(350,44,14)+
  `<path d="M96 250Q40 252 60 222Q90 232 120 214Z"/>`+
  [[128,186],[150,166],[176,154],[204,152],[230,160]].map(([x,y])=>`<path d="M${x-12} ${y+8}L${x} ${y-16}L${x+12} ${y+8}Z"/>`).join("")+
  `<path d="M100 236Q100 170 180 170Q252 172 260 236Z"/><ellipse cx="180" cy="232" rx="44" ry="20"/>`+
  `<rect x="120" y="226" width="30" height="40" rx="12"/><rect x="214" y="226" width="30" height="40" rx="12"/>`+
  `<path d="M236 190Q240 110 290 104Q340 104 342 140Q342 172 300 176Q270 178 262 200Z"/>`+KW.eye(300,132,8)+KW.smile(320,154,9)+KW.blush(290,154)+`<circle cx="334" cy="134" r="2.500" fill="${INK}"/>`+
  `<path d="M60 262Q52 236 76 232Q100 236 92 262Z"/><path d="M58 240L66 248L74 238L82 248L90 240" fill="none"/>`+LA.flower(360,292,.8)},
 {c:"ani",n:{es:"Búho en la rama",ca:"Mussol a la branca",en:"Owl on a branch"},art:()=>
  `<path d="M320 70A40 40 0 1 0 350 130A34 34 0 1 1 320 70Z"/>`+LA.star(60,50,10)+LA.star(120,30,7)+LA.star(260,40,8)+
  `<path d="M0 236Q120 220 220 232Q300 238 400 222V250Q300 262 220 256Q120 248 0 262Z"/><path d="M300 238Q320 210 344 214Q330 230 312 240Z"/><ellipse cx="350" cy="214" rx="14" ry="8" transform="rotate(-20 350 214)"/>`+
  `<path d="M140 90L150 60L172 84Z"/><path d="M260 90L250 60L228 84Z"/>`+
  `<path d="M130 160Q130 70 200 70Q270 70 270 160Q270 240 200 244Q130 240 130 160Z"/><path d="M160 180Q200 150 240 180Q236 230 200 234Q164 230 160 180Z"/>`+
  `<path d="M168 196q8 6 16 0M192 196q8 6 16 0M216 196q8 6 16 0M180 212q8 6 16 0M204 212q8 6 16 0" fill="none"/>`+
  `<circle cx="172" cy="122" r="24"/><circle cx="228" cy="122" r="24"/>`+KW.eye(172,124,10)+KW.eye(228,124,10)+`<path d="M192 142L208 142L200 156Z"/>`+
  `<path d="M130 150Q100 180 120 220Q134 200 136 178Z"/><path d="M270 150Q300 180 280 220Q266 200 264 178Z"/>`+
  `<path d="M176 240l-6 12M184 242v12M192 242l6 12M208 242l-6 12M216 242v12M224 240l6 12" fill="none"/>`},
 {c:"ani",n:{es:"Panda y bambú",ca:"Panda i bambú",en:"Panda and bamboo"},art:()=>
  KW.ground(266)+`<rect x="40" y="40" width="20" height="230" rx="6"/><path d="M40 100H60M40 170H60M40 230H60" fill="none"/><path d="M60 110Q90 94 104 104Q86 120 60 118Z"/><path d="M40 180Q12 164 2 172Q16 190 40 188Z"/>`+
  `<rect x="350" y="60" width="18" height="210" rx="6"/><path d="M350 130H368M350 200H368" fill="none"/><path d="M350 140Q320 126 306 134Q324 152 350 148Z"/>`+
  `<path d="M140 272Q124 196 200 186Q276 196 260 272Z"/><ellipse cx="200" cy="246" rx="32" ry="24"/>`+
  `<ellipse cx="136" cy="222" rx="20" ry="32" transform="rotate(25 136 222)" fill="${INK}"/><ellipse cx="166" cy="276" rx="26" ry="14" fill="${INK}"/><ellipse cx="234" cy="276" rx="26" ry="14" fill="${INK}"/>`+
  `<rect x="240" y="150" width="12" height="90" rx="4" transform="rotate(30 246 195)"/><path d="M268 156Q292 140 304 148Q288 166 268 162Z"/><ellipse cx="258" cy="212" rx="20" ry="30" transform="rotate(-25 258 212)" fill="${INK}"/>`+
  `<circle cx="146" cy="80" r="22" fill="${INK}"/><circle cx="254" cy="80" r="22" fill="${INK}"/><ellipse cx="200" cy="128" rx="70" ry="58"/>`+
  `<ellipse cx="172" cy="124" rx="16" ry="20" transform="rotate(30 172 124)" fill="${INK}"/><ellipse cx="228" cy="124" rx="16" ry="20" transform="rotate(-30 228 124)" fill="${INK}"/><circle cx="174" cy="122" r="6" fill="#fff"/><circle cx="226" cy="122" r="6" fill="#fff"/>`+
  `<ellipse cx="200" cy="148" rx="8" ry="6" fill="${INK}"/>`+KW.smile(200,158,8)+KW.blush(156,152)+KW.blush(244,152)},
 {c:"nav",n:{es:"Pingüino con bufanda",ca:"Pingüí amb bufanda",en:"Penguin with a scarf"},art:()=>
  [[40,40],[120,70],[300,40],[360,110],[60,150],[340,190]].map(([x,y])=>LA.flake(x,y,8)).join("")+`<path d="M0 250Q200 230 400 252V300H0Z"/>`+
  `<path d="M200 60Q120 62 116 170Q116 266 200 268Q284 266 284 170Q280 62 200 60Z"/><path d="M200 112Q150 116 150 190Q152 254 200 256Q248 254 250 190Q250 116 200 112Z"/>`+
  `<path d="M118 160Q84 190 96 232Q116 210 124 196Z"/><path d="M282 160Q316 190 304 232Q284 210 276 196Z"/>`+
  `<path d="M140 76Q150 20 200 22Q250 20 260 76Q200 64 140 76Z"/><rect x="136" y="70" width="128" height="16" rx="8"/><circle cx="200" cy="18" r="13"/><path d="M168 46L232 34M160 60L240 50" fill="none"/>`+
  KW.eye(178,118,8)+KW.eye(222,118,8)+`<path d="M188 136L212 136L200 150Z"/>`+KW.blush(160,140)+KW.blush(240,140)+
  `<path d="M138 158Q200 182 262 158L264 176Q200 200 136 176Z"/><path d="M226 172L236 230L256 226L244 170Z"/><path d="M234 214H252M231 200H249" fill="none"/>`+
  `<ellipse cx="172" cy="270" rx="22" ry="10"/><ellipse cx="228" cy="270" rx="22" ry="10"/>`},
 {c:"nav",n:{es:"Árbol de Navidad",ca:"Arbre de Nadal",en:"Christmas tree"},art:()=>
  `<path d="M0 266H400V300H0Z"/><rect x="186" y="236" width="28" height="30"/>`+
  `<path d="M200 50L270 140H240L300 206H260L320 246H80L140 206H100L160 140H130Z"/>`+
  `<path d="M150 150Q200 172 254 146M122 214Q200 240 280 210" fill="none"/>`+
  [[176,110],[226,124],[160,180],[214,190],[266,200],[130,232],[250,236],[190,226]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="9"/><rect x="${x-3}" y="${y-13}" width="6" height="5"/>`).join("")+
  LA.star(200,44,22)+KW.gift(60,224,56,42)+KW.gift(290,230,64,36)+KW.gift(124,244,40,22)+
  KW.dots([[40,60,4],[80,120,3],[340,60,4],[360,150,3],[30,180,3]])},
 {c:"nav",n:{es:"Papá Noel",ca:"Pare Noel",en:"Santa"},art:()=>
  [[40,50],[360,60],[50,200],[350,220]].map(([x,y])=>LA.flake(x,y,8)).join("")+
  `<path d="M120 110Q120 30 210 40Q290 50 300 140Q320 150 312 164Q296 168 292 150Q270 80 220 70Q170 68 152 110Z"/><circle cx="306" cy="168" r="16"/>`+
  `<path d="M110 160Q90 230 150 262Q200 290 250 262Q310 230 290 160Q272 196 250 186Q230 210 200 200Q170 210 150 186Q128 196 110 160Z"/>`+
  `<ellipse cx="200" cy="146" rx="78" ry="54"/><rect x="108" y="104" width="184" height="26" rx="13"/>`+
  KW.eye(176,150,8)+KW.eye(224,150,8)+KW.blush(152,170)+KW.blush(248,170)+`<circle cx="200" cy="170" r="11"/>`+
  `<path d="M200 182Q176 170 160 186Q176 196 200 188Q224 196 240 186Q224 170 200 182Z"/><path d="M188 204Q200 212 212 204" fill="none"/>`+
  `<path d="M160 136Q176 128 190 136M210 136Q224 128 240 136" fill="none"/>`},
 {c:"nav",n:{es:"Muñeco de nieve",ca:"Ninot de neu",en:"Snowman"},art:()=>
  [[40,40],[110,90],[300,40],[360,120],[50,170],[350,200]].map(([x,y])=>LA.flake(x,y,7)).join("")+`<path d="M0 246Q200 228 400 250V300H0Z"/>`+LA.pine(50,262,90,1)+LA.pine(352,260,100,1)+
  `<circle cx="200" cy="222" r="56"/><circle cx="200" cy="142" r="42"/><circle cx="200" cy="200" r="5"/><circle cx="200" cy="224" r="5"/><circle cx="200" cy="248" r="5"/>`+
  `<path d="M160 216L118 176M118 176L104 172M118 176L112 162M240 216L282 176M282 176L296 172M282 176L288 162" fill="none"/>`+
  `<rect x="160" y="54" width="80" height="50" rx="6"/><rect x="146" y="100" width="108" height="14" rx="6"/><rect x="160" y="80" width="80" height="12"/>`+
  KW.eye(186,134,6)+KW.eye(214,134,6)+`<path d="M200 144L232 152L200 156Z"/>`+KW.blush(176,154,.8)+KW.blush(224,154,.8)+`<path d="M186 164Q200 172 214 164" fill="none"/>`+
  `<path d="M162 176Q200 194 238 176L240 190Q200 208 160 190Z"/><path d="M220 190L230 236L248 232L236 188Z"/>`},
 {c:"nav",n:{es:"Reno",ca:"Ren",en:"Reindeer"},art:()=>
  LA.star(50,50,10)+LA.star(350,40,9)+[[40,170],[360,180],[90,250],[320,260]].map(([x,y])=>LA.flake(x,y,7)).join("")+
  `<path d="M160 90Q136 50 110 40M140 64Q120 60 112 72M126 50Q120 28 132 18M240 90Q264 50 290 40M260 64Q280 60 288 72M274 50Q280 28 268 18" fill="none" stroke-width="14" stroke-linecap="round"/><path d="M160 90Q136 50 110 40M140 64Q120 60 112 72M126 50Q120 28 132 18M240 90Q264 50 290 40M260 64Q280 60 288 72M274 50Q280 28 268 18" fill="none" stroke="#fff" stroke-width="8.500" stroke-linecap="round"/>`+
  `<path d="M140 108Q104 92 100 112Q114 128 146 124Z"/><path d="M260 108Q296 92 300 112Q286 128 254 124Z"/>`+
  `<path d="M150 230Q140 300 140 300H260Q260 300 250 230Z"/><path d="M160 236Q200 262 240 236L242 252Q200 280 158 252Z"/>`+
  `<path d="M200 70Q140 70 140 140Q140 210 170 236Q200 254 230 236Q260 210 260 140Q260 70 200 70Z"/><ellipse cx="200" cy="208" rx="40" ry="32"/>`+
  KW.eye(176,140,8)+KW.eye(224,140,8)+`<circle cx="200" cy="190" r="16"/>`+KW.smile(200,214,10)+KW.blush(160,170)+KW.blush(240,170)+`<circle cx="200" cy="246" r="8"/>`},
 {c:"nav",n:{es:"Casita de jengibre",ca:"Caseta de gingebre",en:"Gingerbread house"},art:()=>
  [[40,40],[360,50],[50,150],[350,140]].map(([x,y])=>LA.flake(x,y,7)).join("")+`<path d="M0 262Q200 248 400 264V300H0Z"/>`+
  `<rect x="110" y="140" width="180" height="124"/><path d="M90 150L200 50L310 150Z"/><path d="M104 140Q118 154 132 140Q146 154 160 140Q174 154 188 140Q202 154 216 140Q230 154 244 140Q258 154 272 140Q286 154 296 140" fill="none"/>`+
  `<rect x="250" y="60" width="26" height="50"/><rect x="244" y="52" width="38" height="12" rx="4"/>`+
  `<path d="M178 264V210Q200 188 222 210V264Z"/><circle cx="212" cy="238" r="3"/>`+
  `<rect x="126" y="170" width="38" height="34" rx="4"/><path d="M145 170V204M126 187H164" fill="none"/><rect x="236" y="170" width="38" height="34" rx="4"/><path d="M255 170V204M236 187H274" fill="none"/>`+
  `<circle cx="200" cy="108" r="14"/><path d="M190 100L210 116M210 100L190 116" fill="none"/>`+[[150,120],[250,120],[130,250],[270,250],[160,230],[240,230]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join("")+
  `<path d="M60 262V214M50 214H70" fill="none"/><path d="M60 214Q48 196 60 186Q72 196 60 214" fill="none"/><path d="M340 262V214" fill="none"/><path d="M330 214Q340 196 350 214Q340 206 330 214Z"/>`},
 {c:"cas",n:{es:"Casita de cuento",ca:"Caseta de conte",en:"Fairy-tale cottage"},art:()=>
  LA.sun(350,44,16)+LA.cloud(50,60)+LA.bird(150,50)+KW.ground(262)+LA.tree(50,262,150)+
  `<rect x="140" y="140" width="160" height="124"/><path d="M118 150Q220 30 322 150Z"/><path d="M150 120Q220 70 290 120" fill="none"/>`+
  `<rect x="262" y="66" width="22" height="50"/><path d="M272 58Q262 44 274 36Q288 30 284 18" fill="none"/>`+
  `<path d="M196 264V212Q220 190 244 212V264Z"/><circle cx="236" cy="238" r="3"/>`+
  `<circle cx="168" cy="196" r="18"/><path d="M168 178V214M150 196H186" fill="none"/><circle cx="272" cy="186" r="14"/><path d="M272 172V200M258 186H286" fill="none"/>`+
  `<path d="M150 214H186L180 226H156Z"/>`+[154,166,178].map(x=>`<circle cx="${x}" cy="210" r="5"/>`).join("")+
  `<path d="M196 264Q190 284 172 300H268Q250 284 244 264Z"/>`+LA.flower(320,290,.8)+LA.flower(350,292,.6)+LA.mush(120,284,.9)},
 {c:"cas",n:{es:"Dulces con cara",ca:"Llaminadures amb cara",en:"Smiling sweets"},art:()=>
  KW.dots([[40,40],[360,40],[200,24],[30,160],[370,160]])+`<path d="M0 274H400V300H0Z"/>`+
  `<path d="M70 274L54 190H146L130 274Z"/><path d="M62 230H138M58 210H142M66 252H134" fill="none"/><path d="M48 194Q40 150 80 150Q90 120 120 132Q156 130 152 194Z"/><circle cx="100" cy="122" r="10"/>`+KW.eye(86,174,5)+KW.eye(114,174,5)+KW.smile(100,182,6)+
  `<path d="M184 274L200 150L216 274Z"/><path d="M188 244H212M192 214H208M195 184H205" fill="none"/><circle cx="200" cy="132" r="36"/><path d="M168 126Q200 110 232 126" fill="none"/>`+KW.eye(188,136,5)+KW.eye(212,136,5)+KW.smile(200,146,6)+KW.dots([[184,112,2.500],[212,108,2.500],[226,122,2.500]])+
  `<rect x="296" y="150" width="10" height="124" rx="4"/><circle cx="301" cy="128" r="46"/><path d="M301 128m-30 0a30 30 0 0 1 30 -30a22 22 0 0 1 22 22a14 14 0 0 1 -14 14a8 8 0 0 1 -8 -8" fill="none"/>`+KW.eye(288,138,4)+KW.eye(314,138,4)+KW.smile(301,146,5)+
  KW.heart(150,60,.8)+KW.heart(250,60,.8)}
];

/* Premios de los destinos: escenas grandes con sus peluches, más trabajadas que los dibujos de Pintar */
const RW={
 xmasTree:(x,y,h)=>{const s=h/220;const P=(a,b)=>`${f1(x+a*s)} ${f1(y+b*s)}`;return `<rect x="${f1(x-14*s)}" y="${f1(y-30*s)}" width="${f1(28*s)}" height="${f1(30*s)}"/><path d="M${P(0,-220)}L${P(70,-130)}L${P(40,-130)}L${P(100,-64)}L${P(60,-64)}L${P(120,-24)}L${P(-120,-24)}L${P(-60,-64)}L${P(-100,-64)}L${P(-40,-130)}L${P(-70,-130)}Z"/><path d="M${P(-50,-120)}Q${P(0,-98)} ${P(54,-124)}M${P(-78,-56)}Q${P(0,-30)} ${P(80,-60)}" fill="none"/>`+[[-24,-160],[26,-146],[-40,-90],[14,-80],[66,-70],[-70,-40],[50,-36]].map(([a,b])=>`<circle cx="${f1(x+a*s)}" cy="${f1(y+b*s)}" r="${f1(8*s)}"/>`).join("")+LA.star(x,f1(y-226*s),f1(20*s))},
 unicorn:(tx,ty,sc,flip)=>`<g transform="translate(${tx} ${ty}) scale(${flip?-sc:sc} ${sc})">`+
  `<path d="M-72 -24Q-108 -32 -104 -4Q-120 14 -96 26Q-100 46 -76 38" fill="none" stroke-width="16" stroke-linecap="round"/><path d="M-72 -24Q-108 -32 -104 -4Q-120 14 -96 26Q-100 46 -76 38" fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/>`+
  [-52,-30,12,34].map(x=>`<rect x="${x}" y="12" width="17" height="54" rx="8"/><rect x="${x}" y="54" width="17" height="12" rx="3"/>`).join("")+
  `<ellipse cx="-8" cy="0" rx="66" ry="38"/><path d="M34 -20Q44 -60 62 -74L92 -50Q68 -32 58 0Z"/><path d="M62 -86Q58 -108 72 -104Q76 -94 72 -84Z"/><ellipse cx="108" cy="-48" rx="20" ry="15"/><ellipse cx="116" cy="-52" rx="2.500" ry="3.500"/><circle cx="82" cy="-68" r="30"/><path d="M76 -96L90 -136L98 -94Z"/><path d="M79 -106L94 -110M83 -118L95 -121" fill="none"/>`+
  `<path d="M96 -50Q106 -40 118 -46" fill="none"/>`+KW.shut(78,-72,7)+KW.blush(72,-56,.8)+
  `<path d="M64 -92Q46 -90 46 -72Q32 -64 42 -48Q32 -32 48 -24Q52 -42 58 -54Q56 -76 70 -88Z"/></g>`
};
CPG.push(
 {n:{es:"Navidad en casa",ca:"Nadal a casa",en:"Christmas at home"},art:()=>
  `<path d="M0 236H400V300H0Z"/><path d="M0 236H400" fill="none"/>`+
  `<rect x="26" y="34" width="110" height="96"/><path d="M81 34V130M26 82H136" fill="none"/>`+LA.flake(52,56,6)+LA.flake(110,60,5)+LA.flake(56,108,5)+LA.flake(112,106,6)+
  `<path d="M18 28H144V40H18Z"/><path d="M18 40Q34 90 22 140H40Q48 90 44 40Z"/><path d="M144 40Q128 90 140 140H122Q114 90 118 40Z"/>`+
  `<rect x="262" y="126" width="124" height="110"/><rect x="254" y="114" width="140" height="14" rx="4"/><path d="M286 236V186Q324 150 362 186V236Z"/>`+
  `<path d="M300 230L348 220M304 220L344 232" fill="none"/><path d="M322 226Q306 206 320 184Q326 200 334 194Q346 212 330 226Z"/>`+
  [278,318,358].map(x=>`<path d="M${x-8} 128V150L${x-14} 162Q${x-10} 172 ${x+2} 166L${x+10} 154V128Z"/><rect x="${x-10}" y="128" width="20" height="8"/>`).join("")+
  `<path d="M254 114Q270 126 286 114Q302 126 318 114Q334 126 350 114Q366 126 382 114" fill="none"/>`+
  RW.xmasTree(190,236,190)+KW.gift(116,212,40,30)+KW.gift(222,216,46,26)+
  `<ellipse cx="200" cy="276" rx="150" ry="18"/><ellipse cx="200" cy="276" rx="120" ry="11"/>`+chLA("duoP",318,300,104)+LA.frame()},
 {n:{es:"Fiesta de cumpleaños",ca:"Festa d'aniversari",en:"Birthday party"},art:()=>
  `<path d="M0 240H400V300H0Z"/><path d="M0 40Q200 80 400 40" fill="none"/>`+[...Array(12)].map((_,k)=>{const x=10+k*33,y=40+Math.sin(Math.PI*(x/400))*20;return `<path d="M${f1(x)} ${f1(y)}L${f1(x+28)} ${f1(y+2)}L${f1(x+14)} ${f1(y+26)}Z"/>`}).join("")+
  [[40,120,"#"],[70,104],[54,150]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="22"/><path d="M${x} ${y+22}Q${x+10} ${y+70} ${x+16} 236" fill="none"/>`).join("")+
  [[340,112],[370,130],[352,150]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="22"/><path d="M${x} ${y+22}Q${x-10} ${y+70} ${x-14} 236" fill="none"/>`).join("")+
  `<rect x="110" y="186" width="180" height="12" rx="4"/><path d="M122 198V240M278 198V240" fill="none"/><path d="M110 198H290L284 214Q200 222 116 214Z"/>`+
  `<rect x="150" y="146" width="100" height="40" rx="6"/><rect x="164" y="116" width="72" height="32" rx="6"/><rect x="178" y="94" width="44" height="24" rx="5"/>`+
  `<path d="M150 158Q162 168 174 158Q186 168 198 158Q210 168 222 158Q234 168 246 158" fill="none"/>`+
  [188,200,212].map(x=>`<rect x="${x-3}" y="76" width="6" height="18"/><path d="M${x} 74Q${x-6} 64 ${x} 56Q${x+6} 64 ${x} 74Z"/>`).join("")+
  KW.gift(20,212,46,28)+KW.gift(330,208,50,32)+KW.dots([[100,70,4],[300,70,4],[140,110,3],[260,104,3],[200,140,3]])+
  chLA("girlL",84,296,112)+chLA("dogL",318,298,74)+LA.frame()},
 {n:{es:"El castillo mágico",ca:"El castell màgic",en:"The magic castle"},art:()=>
  [170,152,134,116].map(r=>`<path d="M${230-r} 210A${r} ${r} 0 0 1 ${230+r} 210H${230+r-18}A${r-18} ${r-18} 0 0 0 ${230-r+18} 210Z"/>`).join("")+LA.cloud(40,90,1.2)+LA.star(30,30,10)+LA.star(380,30,9)+
  `<rect x="200" y="120" width="120" height="100"/>`+[200,216,232,248,264,280,296,312].map(x=>`<rect x="${x}" y="110" width="9" height="11"/>`).join("")+
  `<rect x="176" y="96" width="38" height="124"/><path d="M170 100L195 52L220 100Z"/><rect x="306" y="96" width="38" height="124"/><path d="M300 100L325 52L350 100Z"/><rect x="238" y="74" width="44" height="56"/><path d="M232 78L260 32L288 78Z"/>`+
  `<path d="M195 52V38L210 43L195 48M325 52V38L340 43L325 48M260 32V16L276 22L260 28" fill="none"/><path d="M244 220V186Q260 170 276 186V220Z"/><path d="M190 130V118Q195 112 200 118V130Z"/><path d="M320 130V118Q325 112 330 118V130Z"/>`+
  `<path d="M0 214Q120 200 220 214T400 210V300H0Z"/><path d="M244 220Q236 260 200 300H300Q276 260 276 220Z"/>`+
  RW.unicorn(110,218,.82)+LA.flower(30,292,.8)+LA.flower(380,292,.8)+LA.bfly(170,170,.7)+chLA("girlL",330,298,110)+LA.frame()},
 {n:{es:"Pícnic en el campo",ca:"Pícnic al camp",en:"Picnic in the countryside"},art:()=>
  LA.sun(350,44,16)+LA.cloud(130,50,.9)+`<path d="M40 60L64 36L88 60L64 92Z"/><path d="M40 60H88M64 36V92" fill="none"/><path d="M64 92Q70 120 60 140Q52 160 66 184" fill="none"/><path d="M62 112l-10 -6v12zM62 112l10 -6v12zM60 140l-10 -6v12zM60 140l10 -6v12z"/>`+
  `<path d="M0 190Q120 160 240 186T400 176V300H0Z"/>`+LA.tree(352,206,170)+
  `<path d="M60 236L330 220L370 290L20 300Z"/>`+[0,1,2,3,4,5].map(k=>`<path d="M${f1(60+k*54)} ${f1(236-k*3.2)}L${f1(20+k*70)} 300" fill="none"/>`).join("")+[1,2].map(k=>`<path d="M${f1(60-13*k)} ${f1(236+21*k)}L${f1(330+13*k)} ${f1(220+23*k)}" fill="none"/>`).join("")+
  `<path d="M96 244H150L144 278H102Z"/><path d="M102 246Q123 216 144 246" fill="none"/><path d="M96 254H150M98 266H148" fill="none"/>`+
  `<path d="M176 268L206 248L212 272Z"/><path d="M216 274L246 254L250 280Z"/><circle cx="268" cy="262" r="10"/><path d="M268 252q2 -8 8 -8" fill="none"/><rect x="286" y="234" width="16" height="34" rx="4"/><rect x="290" y="226" width="8" height="10"/>`+
  LA.bfly(150,150,.8)+LA.bfly(250,120,.6)+LA.flower(20,290,.6)+chLA("duoP",210,250,100)+LA.frame()}
);

/* orden de premio en destinos: escenas grandes primero; los dibujos sencillos antiguos ya no se dan como premio */
const COLORD=[20,12,21,13,22,14,23,15,16,17,18,19];
/* Dibujos para pintar: ilustraciones de Openclipart (dominio público, CC0), normalizadas a 1600×1200 en dib/ y miniaturas en dib/th/ */
const PICS=[[333795, "fan", "Unicornio feliz", "Unicorn feliç", "Happy unicorn"], [273480, "fan", "Unicornio con alas", "Unicorn amb ales", "Winged unicorn"], [312992, "fan", "Unicornio de cuento", "Unicorn de conte", "Storybook unicorn"], [312542, "fan", "Sirenita", "Sireneta", "Little mermaid"], [26454, "fan", "Hada madrina", "Fada padrina", "Fairy godmother"], [4492, "fan", "Hada volando", "Fada volant", "Flying fairy"], [330220, "fan", "Dragoncito", "Dragonet", "Little dragon"], [1384, "fan", "Dragón simpático", "Drac simpàtic", "Friendly dragon"], [270697, "fan", "Baile de princesa", "Ball de princesa", "Princess dance"], [228819, "fan", "Bailarina", "Ballarina", "Ballerina"], [213596, "fan", "Muñeca", "Nina", "Doll"], [148945, "fan", "Niña con osito", "Nena amb osset", "Girl with a teddy"], [171600, "fan", "Niña y pajarito", "Nena i ocellet", "Girl and bird"], [316831, "fan", "Amigos", "Amics", "Friends"], [312543, "ani", "Gatito", "Gatet", "Kitten"], [331648, "ani", "Gatito en la taza", "Gatet a la tassa", "Kitten in a cup"], [337558, "ani", "Gato feliz", "Gat feliç", "Happy cat"], [273483, "ani", "Gato", "Gat", "Cat"], [330236, "ani", "Gato curioso", "Gat curiós", "Curious cat"], [3673, "ani", "Cachorro", "Cadell", "Puppy"], [212978, "ani", "Perro San Bernardo", "Gos Sant Bernat", "Saint Bernard"], [213981, "ani", "Perrito peludo", "Gosset pelut", "Fluffy puppy"], [330264, "ani", "Perrito corgi", "Gosset corgi", "Corgi puppy"], [213606, "ani", "Conejito", "Conillet", "Bunny"], [270699, "ani", "Conejo y huevos", "Conill i ous", "Bunny and eggs"], [182199, "ani", "Conejita", "Conilleta", "Little bunny"], [187792, "ani", "Osito con regalo", "Osset amb regal", "Teddy with a present"], [325105, "ani", "Oso polar", "Ós polar", "Polar bear"], [330237, "ani", "Osito polar", "Osset polar", "Polar bear cub"], [187797, "ani", "Panda patinador", "Panda patinador", "Skating panda"], [75271, "ani", "Búho", "Mussol", "Owl"], [330247, "ani", "Búho pastelito", "Mussol pastisset", "Cupcake owl"], [315664, "ani", "Pajaritos", "Ocellets", "Little birds"], [316317, "ani", "Pollito", "Pollet", "Chick"], [350184, "ani", "Gallina y pollitos", "Gallina i pollets", "Hen and chicks"], [245555, "ani", "Cerdito", "Porquet", "Piglet"], [300471, "ani", "Cerdito con alas", "Porquet amb ales", "Flying piglet"], [171862, "ani", "Ovejita", "Ovelleta", "Little sheep"], [10211, "ani", "Vaca", "Vaca", "Cow"], [284788, "ani", "Caballito", "Cavallet", "Pony"], [215187, "ani", "León", "Lleó", "Lion"], [219757, "ani", "Tigre", "Tigre", "Tiger"], [190345, "ani", "Jirafa", "Girafa", "Giraffe"], [214373, "ani", "Elefante", "Elefant", "Elephant"], [330213, "ani", "Zorrito", "Guineu", "Little fox"], [297147, "ani", "Ardilla", "Esquirol", "Squirrel"], [330563, "ani", "Hámster", "Hàmster", "Hamster"], [76111, "ani", "Rana", "Granota", "Frog"], [79471, "ani", "Mariquita", "Marieta", "Ladybird"], [352670, "ani", "Mariposa", "Papallona", "Butterfly"], [284790, "ani", "Mariposa y flor", "Papallona i flor", "Butterfly and flower"], [194261, "ani", "Pez feliz", "Peix feliç", "Happy fish"], [338923, "ani", "Pez payaso", "Peix pallasso", "Clownfish"], [204074, "ani", "Pulpo", "Pop", "Octopus"], [257830, "ani", "Ballena", "Balena", "Whale"], [46279, "ani", "Ballena con corazón", "Balena amb cor", "Heart whale"], [74233, "ani", "Tortuga marina", "Tortuga marina", "Sea turtle"], [181732, "ani", "Medusa", "Medusa", "Jellyfish"], [203486, "ani", "Bajo el mar", "Sota el mar", "Under the sea"], [325507, "nav", "Papá Noel", "Pare Noel", "Santa"], [187799, "nav", "Papá Noel y su reno", "Pare Noel i el ren", "Santa and his reindeer"], [312539, "nav", "El trineo", "El trineu", "Santa's sleigh"], [268849, "nav", "Papá Noel con regalos", "Pare Noel amb regals", "Santa with presents"], [206178, "nav", "Papá Noel con el saco", "Pare Noel amb el sac", "Santa with his sack"], [187796, "nav", "Panda navideño", "Panda nadalenc", "Christmas panda"], [325425, "nav", "Muñeco de nieve", "Ninot de neu", "Snowman"], [325424, "nav", "Pajarito con gorro", "Ocellet amb barret", "Bird in a hat"], [187781, "nav", "Árbol de Navidad", "Arbre de Nadal", "Christmas tree"], [287961, "nav", "Árbol de adornos", "Arbre d'ornaments", "Ornament tree"], [187793, "nav", "Campanas", "Campanes", "Bells"], [268851, "nav", "Velas de Navidad", "Espelmes de Nadal", "Christmas candles"], [268852, "nav", "Angelito", "Angelet", "Little angel"], [310893, "nav", "Ángel", "Àngel", "Angel"], [187795, "nav", "Paseo en trineo", "Passeig en trineu", "Sleigh ride"], [268850, "nav", "Reno", "Ren", "Reindeer"], [187782, "nav", "Renos", "Rens", "Reindeer friends"], [273240, "cas", "Helado", "Gelat", "Ice cream"], [17002, "cas", "Polo", "Gelat de pal", "Ice lolly"], [339136, "cas", "Casa de madera", "Casa de fusta", "Wooden house"], [215974, "cas", "Cochecito", "Cotxet", "Little car"], [321462, "cas", "De paseo en coche", "De passeig amb cotxe", "Car ride"], [70039, "cas", "Tren", "Tren", "Train"], [272531, "cas", "Cohete", "Coet", "Rocket"], [233780, "cas", "Robot", "Robot", "Robot"], [313999, "cas", "En bici", "En bici", "On the bike"], [246716, "cas", "Setas", "Bolets", "Mushrooms"], [234766, "cas", "Arcoíris", "Arc de Sant Martí", "Rainbow"], [67015, "cas", "Castillo de arena", "Castell de sorra", "Sandcastle"], [187791, "cas", "Calabaza", "Carbassa", "Pumpkin"], [321623, "cas", "Flor", "Flor", "Flower"], [231063, "cas", "Árbol feliz", "Arbre feliç", "Happy tree"], [241492, "cas", "El girasol", "El gira-sol", "The sunflower"]];
const RPICS=[[313995, "El reino de los unicornios", "El regne dels unicorns", "Unicorn kingdom"], [314003, "Sirena y delfines", "Sirena i dofins", "Mermaid and dolphins"], [314000, "La noche de Navidad", "La nit de Nadal", "Christmas night"], [195905, "El jardín de las mariposas", "El jardí de les papallones", "Butterfly garden"], [314846, "El gran castillo", "El gran castell", "The great castle"], [318322, "El arrecife", "L'escull", "The reef"], [313993, "Cabaña en la nieve", "Cabana a la neu", "Snowy cabin"], [302297, "La fiesta de los conejos", "La festa dels conills", "Bunny party"], [220149, "La selva", "La selva", "The jungle"], [195906, "Los osos del bosque", "Els óssos del bosc", "Forest bears"], [170171, "Buceando", "Bussejant", "Diving"], [270696, "Pueblo nevado", "Poble nevat", "Snowy village"], [171607, "El árbol de los gatos", "L'arbre dels gats", "The cat tree"], [336515, "La reina sirena", "La reina sirena", "Mermaid queen"], [313998, "Excursión en bici", "Excursió en bici", "Bike trip"], [284793, "El oso goloso", "L'ós llaminer", "Honey bear"], [355109, "El pueblo", "El poble", "The village"], [22525, "Ramo de flores", "Ram de flors", "Bunch of flowers"], [277391, "Mandala de flores", "Mandala de flors", "Flower mandala"], [317949, "Campana mágica", "Campana màgica", "Magic bell"], [275734, "Pez de fantasía", "Peix de fantasia", "Fantasy fish"], [345968, "Vidriera de Navidad", "Vitrall de Nadal", "Christmas window"], [277393, "Mandala de hojas", "Mandala de fulles", "Leaf mandala"], [327342, "El baile de los peces", "El ball dels peixos", "Fish dance"], [286436, "Mandala estrella", "Mandala estrella", "Star mandala"]];
const PIC={};PICS.forEach(a=>PIC[a[0]]={c:a[1],n:{es:a[2],ca:a[3],en:a[4]},img:1});RPICS.forEach(a=>PIC[a[0]]={c:"rew",n:{es:a[1],ca:a[2],en:a[3]},img:1,big:1});
const PORD=["p333795", "p312543", "p325507", "p273240", "p331648", "p273480", "p337558", "p187799", "p17002", "p273483", "p312992", "p330236", "p312539", "p339136", "p3673", "p312542", "p212978", "p268849", "p215974", "p213981", "p26454", "p330264", "p206178", "p321462", "p213606", "p4492", "p270699", "p187796", "p70039", "p182199", "p330220", "p187792", "p325425", "p272531", "p325105", "p1384", "p330237", "p325424", "p233780", "p187797", "p270697", "p75271", "p187781", "p313999", "p330247", "p228819", "p315664", "p287961", "p246716", "p316317", "p213596", "p350184", "p187793", "p234766", "p245555", "p148945", "p300471", "p268851", "p67015", "p171862", "p171600", "p10211", "p268852", "p187791", "p284788", "p316831", "p215187", "p310893", "p321623", "p219757", "p190345", "p187795", "p231063", "p214373", "p330213", "p268850", "p241492", "p297147", "p330563", "p187782", "p76111", "p79471", "p352670", "p284790", "p194261", "p338923", "p204074", "p257830", "p46279", "p74233", "p181732", "p203486"];
const pOpen=()=>new Set(PORD.slice(0,Math.min(PORD.length,3+(S.dun|0))));
/* premios de destino por clave: s<i> escena del álbum, c<i> dibujo de los peluches, p<id> lámina grande. REW_OLD es el orden anterior (para migrar lo ya ganado). */
const REW_OLD=[];for(let i=0;i<12;i++)REW_OLD.push("s"+i,"c"+COLORD[i]);
const RIDS=RPICS.map(a=>"p"+a[0]),REW=[];for(let i=0;i<12;i++)REW.push("s"+i,RIDS[2*i],"c"+COLORD[i],RIDS[2*i+1]);RIDS.slice(24).forEach(k=>REW.push(k));
const REWSET=new Set(REW);
const PAL12=["#E5484D","#FF8A3D","#FFD23F","#7CCB5B","#2FA46B","#4FB3E8","#3B6FD9","#8E4EC6","#FF8FB8","#8B5E3C","#2B2350","#FFFFFF"];
const destReached=(id,k)=>{const g=gs(id);for(let l=(k-1)*4+1;l<=k*4;l++)if(!(g.done[l-1]>0))return false;return true};
const destClaimed=(id,k)=>(S.dest[gk(id)]||[]).includes(k);
function claimDest(id,k){
  if(!destReached(id,k)){SND.no();return}
  if(destClaimed(id,k)){renderCorner();return}
  (S.dest[gk(id)]=S.dest[gk(id)]||[]).push(k);
  const pk=drawStickers(3);const rew=REW.find(k=>!S.ru.includes(k))||null;if(rew){S.ru.push(rew);S.unl=S.ru.length}
  const bonus=rew?0:40;S.coins+=bonus;save();
  const nm=rew?rewName(rew):"";
  const extra=(rew?`<div class="q">${esc(t(rew[0]==="s"?"dest_scene":"dest_color",{n:nm}))}</div>`:"")+(bonus?`<span class="badge big2">+${bonus} ${COIN}</span>`:"");
  const btns=(rew?`<button class="big" data-a="${rew[0]==="s"?"scene":"cpage"}" data-v="${rew[0]==="s"?rew.slice(1):rew}">${t("dest_go")}</button>`:"")+`<button class="pill" data-a="map" data-v="${id}">${t("tomap")}</button>`;
  showPack(t("dest_title"),pk,extra,btns,[[t("dest_v"),S.lang],[t("sobre_v"),S.lang]]);
  SND.win();[.2,.5,.8].forEach((x,i)=>setTimeout(()=>burst(innerWidth*x,innerHeight*.45,50),i*220));
}
const rewName=k=>k[0]==="s"?SCN[+k.slice(1)].n[S.lang]:PG(k).n[S.lang];
function renderCorner(){
  view="corner";G=null;
  const thumb=k=>{const ok=S.ru.includes(k),sc=k[0]==="s",i=+k.slice(1);if(!ok)return `<div class="st ctile lockd">${sc?'<span class="lk">🔒</span>':cthumb(k)}<span>🔒 ${t("dest_lock")}</span></div>`;
    return `<button class="st ctile" data-a="${sc?"scene":"cpage"}" data-v="${sc?i:k}">${sc?`<svg viewBox="0 0 400 300">${SCN[i].bg}${(S.place[i]||[]).map(p=>`<text x="${p.x*4}" y="${p.y*3}" font-size="34" text-anchor="middle" dominant-baseline="central">${p.e}</text>`).join("")}</svg>`:cthumb(k)}<span>${esc(rewName(k))}</span></button>`};
  const sub=f=>{const all=REW.filter(f),got=all.filter(k=>S.ru.includes(k)),nx=all.filter(k=>!S.ru.includes(k));return got.map(thumb).join("")+nx.slice(0,3).map(thumb).join("")+(nx.length>3?`<div class="st ctile lockd more"><span class="lk">+${nx.length-3}</span><span>${t("more_rew")}</span></div>`:"")};
  app.innerHTML=`<div class="row"><button class="ic" data-a="home" aria-label="${t("home")}">${IC.back}</button><h1>${t("corner")}</h1><span class="sp"></span><span class="badge">🌟 ${S.st.length}/${STICK.length}</span></div>
  <div class="pnote">${t("corner_info")}</div>
  <h2>🌟 ${t("coll")} · ${S.cdone.length}/${COLL.length}</h2><div class="pnote">${t("coll_info")}</div><div class="ccards">${COLL.map((c,i)=>{const have=c.s.filter(x=>S.st.includes(x)).length,done=S.cdone.includes(i);return `<div class="st ccard ${done?"done":""}"><div class="cct"><b>${esc(c.n[S.lang])}</b><span>${have}/10</span></div><div class="ccs">${c.s.map(e=>S.st.includes(e)?`<span class="f">${e}</span>`:"<span>?</span>").join("")}</div><div class="ccp">${itemSVG(c.x)}<span>${done?"✓":"🔒"} ${t("prize")}: ${esc(ITEM[c.x].n[S.lang])}</span></div></div>`}).join("")}</div>
  <h2>🏆 ${t("trophies")}</h2><div class="pnote">${t("tro_info")}</div><div class="tros">${Object.keys(MAXL).map(id=>{const v=S.tro[id]|0;return `<div class="st trs2 ${v?"":"off"}"><span class="ti">${TROPH[v]}</span><span>${t(id)}</span><small>${v?t("tro"+v):"–"}</small></div>`}).join("")}</div>
  <h2>📒 ${t("album")}</h2><div class="cgrid">${sub(k=>k[0]==="s")}</div><h2>🖍️ ${t("coloring")}</h2><div class="cgrid">${sub(k=>k[0]!=="s")}${[...Array(12).keys()].filter(i=>!COLORD.includes(i)&&(PDB.urls.has("c"+i)||(S.colr[i]&&Object.keys(S.colr[i]).length))).map(i=>`<button class="st ctile" data-a="cpage" data-v="c${i}">${cthumb("c"+i)}<span>${esc(CPG[i].n[S.lang])}</span></button>`).join("")}</div>`;
}
let stSel=-1;
function renderScene(i){
  view="scene";const pl=S.place[i]||(S.place[i]=[]);
  app.innerHTML=`<div class="row"><button class="ic" data-a="corner" aria-label="${t("corner")}">${IC.back}</button><h1>${esc(SCN[i].n[S.lang])}</h1></div>
  <div class="scene" id="scene" data-i="${i}"><svg viewBox="0 0 400 300" preserveAspectRatio="none">${SCN[i].bg}</svg>${pl.map((p,k)=>`<span class="ps ${k===stSel?"sel":""}" data-pi="${k}" style="left:${p.x}%;top:${p.y}%">${p.e}${k===stSel?`<button class="psx" data-a="stdel" data-v="${k}" aria-label="✕">✕</button>`:""}</span>`).join("")}</div>
  <div class="pnote">${t(S.st.length?"scene_info":"scene_none")}</div><div class="tray">${S.st.map(e=>`<button class="trs" data-a="stadd" data-v="${e}">${e}</button>`).join("")}</div>`;
  const sc=document.getElementById("scene");let drag=null;
  sc.querySelectorAll(".ps").forEach(el=>{el.addEventListener("pointerdown",e=>{if(e.target.closest(".psx"))return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){ }drag={el,k:+el.dataset.pi,x0:e.clientX,y0:e.clientY,moved:false}});
   el.addEventListener("pointermove",e=>{if(!drag||drag.el!==el)return;if(Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)>6)drag.moved=true;if(!drag.moved)return;const r=sc.getBoundingClientRect(),x=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),y=Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100));el.style.left=x+"%";el.style.top=y+"%";pl[drag.k].x=+x.toFixed(1);pl[drag.k].y=+y.toFixed(1)});
   const up=()=>{if(!drag||drag.el!==el)return;const d=drag;drag=null;if(d.moved)save();else{stSel=stSel===d.k?-1:d.k;renderScene(i)}};el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up)});
}
const PG=pid=>typeof pid!=="string"?null:pid[0]==="d"?DIB[+pid.slice(1)]:pid[0]==="p"?PIC[+pid.slice(1)]:pid[0]==="c"?CPG[+pid.slice(1)]:null;
const cpageArt=(pid,th)=>{const p=PG(pid);if(p.img)return `<img src="dib/${th?"th/":""}${pid.slice(1)}.png" alt="" draggable="false"${th?' loading="lazy"':""}>`;const inner=p.art?p.art():p.r.map(d=>`<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none"><style>${LA_CSS}</style><g fill="#fff" stroke="${INK}" stroke-width="${p.art?2.2:3}" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`};
const oldFills=pid=>{if(pid[0]!=="c")return "";const i=+pid.slice(1),f=S.colr[i];return f&&CPG[i].r&&Object.keys(f).length?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none">${CPG[i].r.map((d,k)=>f[k]?`<path d="${d}" fill="${f[k]}"/>`:"").join("")}</svg>`:""};
/* miniatura: lo pintado debajo y el dibujo encima "multiplicado" (el blanco del dibujo deja ver la pintura) */
const cthumb=pid=>{const u=PDB.urls.get(pid),o=u?"":oldFills(pid);return `<div class="cth">${u?`<img src="${u}" alt="">`:o?`<div class="cfill">${o}</div>`:""}<div class="cart">${cpageArt(pid,1)}</div></div>`};
/* dibujos pintados: se guardan como imagen en el aparato (IndexedDB), no en la copia de seguridad */
/* dibujos pintados: IndexedDB "clubpeluches-dibujos". Se guardan como datos binarios ({t:tipo,d:ArrayBuffer}) y no como Blob:
   Safari/iPad (WebKit) rechaza guardar Blob ("Error preparing Blob/File data") y el dibujo se perdía sin avisar.
   PDB.cv guarda el último lienzo de cada dibujo en esta sesión, para no depender de que la escritura haya terminado. */
const PDB={db:null,urls:new Map(),cv:new Map(),ready:null,warned:false};
function pdbOpen(){return new Promise(res=>{try{const r=indexedDB.open("clubpeluches-dibujos",1);r.onupgradeneeded=()=>{try{r.result.createObjectStore("p")}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);r.onblocked=()=>res(null)}catch(e){res(null)}})}
function pdbInit(){return PDB.ready=PDB.ready||(async()=>{PDB.db=await pdbOpen();if(!PDB.db)return;await new Promise(done=>{try{const rq=PDB.db.transaction("p","readonly").objectStore("p").openCursor();
  rq.onsuccess=()=>{const c=rq.result;if(!c){done();return}const v=c.value;let bl=null;if(v instanceof Blob)bl=v;else if(v&&v.d instanceof ArrayBuffer)bl=new Blob([v.d],{type:v.t||"image/png"});if(bl&&!PDB.urls.has(c.key))PDB.urls.set(c.key,URL.createObjectURL(bl));c.continue()};rq.onerror=()=>done()}catch(e){done()}});
  if(view==="corner")renderCorner();else if(view==="paint")renderPaint()})()}
function blobAB(b){return b.arrayBuffer?b.arrayBuffer():new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsArrayBuffer(b)})}
function pdbFail(){if(PDB.warned)return;PDB.warned=true;const d=document.createElement("div");d.className="toast";d.textContent=t("save_fail");document.body.appendChild(d);setTimeout(()=>d.remove(),6000)}
function pdbPut(k,blob){const old=PDB.urls.get(k);if(old)try{URL.revokeObjectURL(old)}catch(e){}if(blob)PDB.urls.set(k,URL.createObjectURL(blob));else{PDB.urls.delete(k);PDB.cv.delete(k)}
  const write=v=>{try{const tx=PDB.db.transaction("p","readwrite"),st=tx.objectStore("p");v?st.put(v,k):st.delete(k);tx.onerror=tx.onabort=()=>pdbFail()}catch(e){pdbFail()}};
  (PDB.ready||Promise.resolve()).then(()=>{if(!PDB.db){pdbFail();return}if(!blob){write(null);return}blobAB(blob).then(ab=>write({t:blob.type||"image/png",d:ab}),()=>pdbFail())})}
const PW=1600,PH=1200,CTOOLS=[["fill","🪣","t_fill"],["pencil","✏️","t_pencil"],["marker","🖍️","t_marker"],["eraser","🧽","t_eraser"]];
const CSZ={pencil:[4,9,16,26],marker:[14,26,44,70],eraser:[18,40,80,140]};
/* brillantina: color base con destellos, como una baldosa de 128 px que se repite (siempre igual, así relleno y trazo encajan) */
const GLIT={G1:["#E9B93A","Oro"],G2:["#B9C2CF","Plata"],G3:["#F06AA8","Rosa"],G4:["#9B6BE0","Lila"],G5:["#3F8EF0","Azul"],G6:["#3CC08A","Verde"],G7:["#E5484D","Rojo"],G8:["#F4F0FF","Arcoíris"]},GT={};
function glitTile(id){if(GT[id])return GT[id];const N=128,c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d"),img=x.createImageData(N,N),d=img.data,[r,g,b]=cRgb(GLIT[id][0]),rb=id==="G8";
  let sd=id.charCodeAt(1)*7919;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let p=0;p<N*N;p++){const v=(rnd()-.5)*46;d[p*4]=Math.max(0,Math.min(255,r+v));d[p*4+1]=Math.max(0,Math.min(255,g+v));d[p*4+2]=Math.max(0,Math.min(255,b+v));d[p*4+3]=255}
  const RB=[[255,80,120],[255,190,40],[90,200,90],[60,160,255],[170,100,255]];
  const dot=(cx,cy,rad,cr,cg,cb,a)=>{for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){if(dx*dx+dy*dy>rad*rad+1)continue;const xx=(cx+dx+N)%N,yy=(cy+dy+N)%N,o=(yy*N+xx)*4,f=a*(1-Math.sqrt(dx*dx+dy*dy)/(rad+1)*.6);d[o]+= (cr-d[o])*f;d[o+1]+=(cg-d[o+1])*f;d[o+2]+=(cb-d[o+2])*f}};
  for(let k=0;k<170;k++){const cx=rnd()*N|0,cy=rnd()*N|0,rad=1+(rnd()*2.6|0);if(rb){const q=RB[rnd()*5|0];dot(cx,cy,rad,q[0],q[1],q[2],.95)}else if(rnd()<.62)dot(cx,cy,rad,255,255,255,.85);else dot(cx,cy,rad,r*.45,g*.45,b*.45,.7)}
  for(let k=0;k<9;k++){const cx=rnd()*N|0,cy=rnd()*N|0;for(let l=-5;l<=5;l++){const f=1-Math.abs(l)/6;dot(cx+l,cy,0,255,255,255,f);dot(cx,cy+l,0,255,255,255,f)}}
  x.putImageData(img,0,0);GT[id]={c,data:x.getImageData(0,0,N,N).data,url:c.toDataURL()};return GT[id]}
const isGl=c=>!!GLIT[c],colCss=c=>isGl(c)?`url(${glitTile(c).url}) center/64px`:c;
function paintStyle(ctx,ox,oy){if(!isGl(pcol))return pcol;const pt=ctx.createPattern(glitTile(pcol).c,"repeat");try{if(ox||oy)pt.setTransform(new DOMMatrix().translate(-ox,-oy))}catch(e){}return pt}
let CP=null,ctool="fill",cprev="fill",pcol="#E5484D",moreCol=false,hueSel=200,cclip=true;const csz={pencil:1,marker:1,eraser:1};
const CNEU=["#FFFFFF","#E6E6E6","#BDBDBD","#8F8F8F","#5E5E5E","#2B2B2B","#111111"],CSKIN=["#FDE7D6","#F7CBA8","#E3AD84","#C88B5F","#9B6541","#5E3A24"];
function cHsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return "#"+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,"0")).join("").toUpperCase()}
const cShades=h=>[94,86,76,66,56,46,36,26].map(l=>cHsl(h,l>85?75:88,l));
const cRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function palHTML(){const sw=c=>`<button class="sw ${c.toUpperCase()===pcol.toUpperCase()?"on":""}" style="background:${colCss(c)}" data-a="pcol" data-v="${c}" aria-label="${isGl(c)?t("glitter")+" "+GLIT[c][1]:t("color")+" "+c}"></button>`;
  let h=`<div class="prow"><span class="cur" style="background:${colCss(pcol)}" aria-hidden="true"></span>${PAL12.map(sw).join("")}<button class="tool ${moreCol?"on":""}" data-a="cmore">🌈 ${t("allcol")}</button></div><div class="prow glit"><span class="pl2">✨ ${t("glitter")}</span>${Object.keys(GLIT).map(sw).join("")}</div>`;
  if(moreCol)h+=`<div class="hue" id="hue"><i id="huek" style="left:${hueSel/3.6}%"></i></div><div class="prow" id="shr">${cShades(hueSel).map(sw).join("")}</div><div class="prow">${CNEU.map(sw).join("")}<span class="gap"></span>${CSKIN.map(sw).join("")}</div>`;
  if(S.rcol.length)h+=`<div class="prow"><span class="pl2">${t("recent")}</span>${S.rcol.map(sw).join("")}</div>`;return h}
function drawPal(){const p=document.getElementById("pal");if(!p)return;p.innerHTML=palHTML();const hue=document.getElementById("hue");if(!hue)return;
  const set=e=>{const r=hue.getBoundingClientRect();hueSel=Math.round(Math.max(0,Math.min(359,(e.clientX-r.left)/r.width*360)));const k=document.getElementById("huek");if(k)k.style.left=hueSel/3.6+"%";const s=document.getElementById("shr");if(s)s.innerHTML=cShades(hueSel).map(c=>`<button class="sw" style="background:${c}" data-a="pcol" data-v="${c}" aria-label="${t("color")} ${c}"></button>`).join("")};
  hue.addEventListener("pointerdown",e=>{e.preventDefault();try{hue.setPointerCapture(e.pointerId)}catch(_){ }set(e);hue.onpointermove=ev=>set(ev)});hue.addEventListener("pointerup",()=>{hue.onpointermove=null});hue.addEventListener("pointercancel",()=>{hue.onpointermove=null})}
function pickCol(c){if(!/^#[0-9A-Fa-f]{6}$/.test(c)&&!isGl(c))return;pcol=c.toUpperCase();S.rcol=[pcol,...S.rcol.filter(x=>x!==pcol)].slice(0,8);save();if(ctool==="eraser"||ctool==="lupa"||ctool==="move")ctool=ctool==="eraser"?"fill":cprev;drawTools();drawPal()}
/* barra de herramientas: tamaño (lápiz, rotulador, goma), "sin salirse", lupa y mover */
function toolsHTML(){const z=CP&&CP.z>1,b=(on,a,v,ic,lab)=>`<button class="tool ${on?"on":""}" data-a="${a}"${v?` data-v="${v}"`:""}><span>${ic}</span>${lab}</button>`;
  let h=`<div class="ctools">${CTOOLS.map(([id,ic,lab])=>b(ctool===id,"ctool",id,ic,t(lab))).join("")}</div><div class="ctools">${b(cclip,"cclip","","🛡️",t("t_clip"))}${b(ctool==="lupa"||z,"czoom","","🔍",t(z?"t_zoomout":"t_zoom"))}${z?b(ctool==="move","ctool","move","✋",t("t_move")):""}<span class="sp"></span><button class="tool" data-a="cundo"><span>↶</span>${t("undo")}</button><button class="tool" data-a="cclear" data-v="${CP?CP.i:""}"><span>🗑️</span>${t("clear")}</button></div>`;
  if(CSZ[ctool])h+=`<div class="csz">${CSZ[ctool].map((w,k)=>`<button class="szb ${csz[ctool]===k?"on":""}" data-a="csz" data-v="${k}" aria-label="${t("t_size")} ${k+1}"><i style="width:${[7,12,19,28][k]}px;height:${[7,12,19,28][k]}px;background:${ctool==="eraser"?"#fff;border:2px solid #2B2350":colCss(pcol)}"></i></button>`).join("")}</div>`;
  const hint=ctool==="lupa"?"h_zoom":ctool==="move"?"h_move":cclip&&ctool==="eraser"?"h_clipe":cclip&&CSZ[ctool]?"h_clipp":"";
  return h+(hint?`<div class="pnote chint">${t(hint)}</div>`:"")}
function drawTools(){const c=document.getElementById("ctl");if(c)c.innerHTML=toolsHTML()}
function renderPaint(){
  view="paint";G=null;const open=pOpen(),tile=k=>open.has(k)?`<button class="st ctile" data-a="cpage" data-v="${k}">${cthumb(k)}<span>${esc(PG(k).n[S.lang])}</span></button>`:`<div class="st ctile lockd">${cthumb(k)}<span>🔒 ${t("dib_lock")}</span></div>`;
  const old=DIB.map((_,i)=>"d"+i).filter(k=>PDB.urls.has(k));
  app.innerHTML=`<div class="row"><button class="ic" data-a="home" aria-label="${t("home")}">${IC.back}</button><h1>🖍️ ${t("paint")}</h1><span class="sp"></span><span class="badge">${open.size}/${PORD.length}</span></div><div class="pnote">${t("paint_info")}</div>`+
   DCAT.map(c=>`<h2>${esc(c.n[S.lang])}</h2><div class="cgrid">${PORD.filter(k=>PG(k).c===c.k).map(tile).join("")}</div>`).join("")+
   (old.length?`<h2>${t("dib_old")}</h2><div class="cgrid">${old.map(k=>`<button class="st ctile" data-a="cpage" data-v="${k}">${cthumb(k)}<span>${esc(PG(k).n[S.lang])}</span></button>`).join("")}</div>`:"")+`<div class="pnote credit">${t("credit")}</div>`;
}
function renderCPage(i){
  const pg=PG(i);if(!pg||(i[0]==="p"&&!pg.big&&!pOpen().has(i))||(i[0]==="p"&&pg.big&&!S.ru.includes(i))){renderPaint();return}
  view="cpage";const back=i[0]==="d"||(i[0]==="p"&&!pg.big)?"paint":"corner";if(ctool==="lupa"||ctool==="move")ctool=cprev;
  app.innerHTML=`<div class="row"><button class="ic" data-a="${back}" aria-label="${t(back)}">${IC.back}</button><h1>${esc(pg.n[S.lang])}</h1></div>
  <div class="st cwrap" id="cwrap"><div class="cin" id="cin"><canvas id="pc" width="${PW}" height="${PH}" aria-label="${esc(pg.n[S.lang])}"></canvas><div class="cart">${cpageArt(i)}</div></div></div>
  <div id="ctl"></div><div class="pal" id="pal"></div>`;
  setupPaint(i);drawTools();drawPal();
}
/* lienzo: rellenar, lápiz, rotulador y goma con 4 tamaños; "sin salirse" recorta el trazo a la zona donde empieza; lupa ×2,5 y mover */
let CTMP=null;
function setupPaint(i){
  const cv=document.getElementById("pc");if(!cv)return;const x=cv.getContext("2d");x.lineCap="round";x.lineJoin="round";
  const cin=document.getElementById("cin"),wrap=document.getElementById("cwrap");
  const cp=CP={i,cv,x,wall:null,undo:[],dirty:false,st:0,pid:null,pen:false,last:null,mid:null,down:null,zm:null,z:1,tx:0,ty:0};
  const under=src=>{if(CP!==cp)return;x.save();x.globalCompositeOperation="destination-over";x.drawImage(src,0,0,PW,PH);x.restore()};
  (PDB.ready||Promise.resolve()).then(()=>{if(CP!==cp)return;const live=PDB.cv.get(i);if(live&&live!==cp.cv){under(live);return}
    const u=PDB.urls.get(i),o=u?null:oldFills(i);if(u||o){const im=new Image();im.onload=()=>under(im);im.src=u||("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o))}});
  const art=new Image();art.onload=()=>{if(CP!==cp)return;const c=document.createElement("canvas");c.width=PW;c.height=PH;const cx=c.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,PW,PH);cx.drawImage(art,0,0,PW,PH);
    const d=cx.getImageData(0,0,PW,PH).data,w=new Uint8Array(PW*PH);for(let p=0,j=0;j<w.length;j++,p+=4)if(d[p]+d[p+1]+d[p+2]<540)w[j]=1;cp.wall=w};
  art.src=PG(i).img?`dib/${i.slice(1)}.png`:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(cpageArt(i));
  const clamp=(v,z)=>Math.max(1-z,Math.min(0,v));
  cp.setZoom=(z,fx,fy)=>{cp.z=z;cp.tx=z>1?clamp(.5-z*fx,z):0;cp.ty=z>1?clamp(.5-z*fy,z):0;apply()};
  function apply(){cin.style.transform=cp.z>1?`translate(${cp.tx*100}%,${cp.ty*100}%) scale(${cp.z})`:""}
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*PW/r.width,(e.clientY-r.top)*PH/r.height]};
  const width=e=>{const b=(CSZ[ctool]||CSZ.pencil)[csz[ctool]|0];return e.pointerType==="pen"&&e.pressure>0?b*(.45+e.pressure*1.1):b};
  /* un tramo del trazo; con zona, se dibuja en un lienzo pequeño, se recorta con la máscara de la zona y se pega */
  function seg(ev,a,c,b,dot){
    const w=width(ev),er=ctool==="eraser",draw=(ctx,ox,oy)=>{ctx.lineWidth=w;ctx.beginPath();if(dot){ctx.arc(b[0]-ox,b[1]-oy,w/2,0,Math.PI*2);ctx.fill()}else{ctx.moveTo(a[0]-ox,a[1]-oy);ctx.quadraticCurveTo(c[0]-ox,c[1]-oy,b[0]-ox,b[1]-oy);ctx.stroke()}};
    if(!cp.zm){x.globalCompositeOperation=er?"destination-out":"source-over";x.strokeStyle=x.fillStyle=er?"#000":paintStyle(x,0,0);draw(x,0,0);x.globalCompositeOperation="source-over";return}
    const pad=w/2+3,x0=Math.max(0,Math.floor(Math.min(a[0],c[0],b[0])-pad)),y0=Math.max(0,Math.floor(Math.min(a[1],c[1],b[1])-pad)),x1=Math.min(PW,Math.ceil(Math.max(a[0],c[0],b[0])+pad)),y1=Math.min(PH,Math.ceil(Math.max(a[1],c[1],b[1])+pad)),W=x1-x0,H=y1-y0;
    if(W<=0||H<=0)return;
    if(!CTMP)CTMP=document.createElement("canvas");if(CTMP.width<W||CTMP.height<H){CTMP.width=Math.max(CTMP.width,W,256);CTMP.height=Math.max(CTMP.height,H,256)}
    const tx=CTMP.getContext("2d");tx.globalCompositeOperation="source-over";tx.clearRect(0,0,W,H);tx.lineCap="round";tx.lineJoin="round";tx.strokeStyle=tx.fillStyle=er?"#000":paintStyle(tx,x0,y0);draw(tx,x0,y0);
    tx.globalCompositeOperation="destination-in";tx.drawImage(cp.zm,x0,y0,W,H,0,0,W,H);tx.globalCompositeOperation="source-over";
    x.globalCompositeOperation=er?"destination-out":"source-over";x.drawImage(CTMP,0,0,W,H,x0,y0,W,H);x.globalCompositeOperation="source-over"}
  function zoneCanvas(m){const c=document.createElement("canvas");c.width=PW;c.height=PH;const cx=c.getContext("2d"),img=cx.createImageData(PW,PH),d=img.data;for(let p=0;p<m.length;p++)if(m[p])d[p*4+3]=255;cx.putImageData(img,0,0);return c}
  cv.addEventListener("pointerdown",e=>{
    if(cp.pid!==null)return;if(e.pointerType==="touch"&&cp.pen)return;e.preventDefault();
    cp.pid=e.pointerId;if(e.pointerType==="pen")cp.pen=true;try{cv.setPointerCapture(e.pointerId)}catch(_){ }
    const p=pos(e);cp.down=p;cp.sx=e.clientX;cp.sy=e.clientY;cp.t0=[cp.tx,cp.ty];
    if(ctool==="lupa"||ctool==="move")return;
    pushUndo();if(ctool==="fill")return;
    cp.zm=null;if(cclip&&cp.wall){const m=zoneMask(cp,p[0],p[1]);if(m)cp.zm=zoneCanvas(m)}
    seg(e,p,p,p,true);cp.last=p;cp.mid=p;dirty();
  });
  cv.addEventListener("pointermove",e=>{
    if(e.pointerId!==cp.pid)return;
    if(ctool==="move"&&cp.z>1){e.preventDefault();const r=wrap.getBoundingClientRect();cp.tx=clamp(cp.t0[0]+(e.clientX-cp.sx)/r.width,cp.z);cp.ty=clamp(cp.t0[1]+(e.clientY-cp.sy)/r.height,cp.z);apply();return}
    if(ctool==="fill"||ctool==="lupa"||ctool==="move"||!cp.last)return;e.preventDefault();
    const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    for(const ev of (evs.length?evs:[e])){const p=pos(ev),m=[(cp.last[0]+p[0])/2,(cp.last[1]+p[1])/2];seg(ev,cp.mid,cp.last,m);cp.last=p;cp.mid=m}
  });
  const up=e=>{if(e.pointerId!==cp.pid)return;cp.pid=null;if(e.pointerType==="pen")setTimeout(()=>{cp.pen=false},800);
    const p=pos(e),tap=Math.hypot(e.clientX-cp.sx,e.clientY-cp.sy)<14;
    if(ctool==="fill"&&cp.down){if(Math.hypot(p[0]-cp.down[0],p[1]-cp.down[1])<40*cp.z&&e.type==="pointerup"){if(cFlood(cp,cp.down[0],cp.down[1],pcol)){SND.tap();dirty()}else cp.undo.pop()}else cp.undo.pop()}
    else if(ctool==="lupa"&&cp.down&&tap&&e.type==="pointerup"){cp.setZoom(2.5,p[0]/PW,p[1]/PH);ctool=cprev;SND.tap();drawTools()}
    cp.last=null;cp.down=null;cp.zm=null;x.globalCompositeOperation="source-over"};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  function pushUndo(){try{cp.undo.push(x.getImageData(0,0,PW,PH));if(cp.undo.length>6)cp.undo.shift()}catch(e){}}
  function dirty(){cp.dirty=true;clearTimeout(cp.st);cp.st=setTimeout(()=>savePaint(cp),400)}
  cp.dirtyFn=dirty;
}
function savePaint(cp){if(!cp||!cp.dirty)return;cp.dirty=false;clearTimeout(cp.st);PDB.cv.set(cp.i,cp.cv);try{cp.cv.toBlob(b=>{if(!b)return;pdbPut(cp.i,b);if(view==="corner"||view==="paint"){const y=window.scrollY;view==="paint"?renderPaint():renderCorner();window.scrollTo(0,y)}},"image/png")}catch(e){}}
function leaveCPage(){if(CP){savePaint(CP);CP=null}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&CP)savePaint(CP)});
/* zona: la cierran las líneas del dibujo; incluye 3 px bajo la línea para que no queden halos blancos */
function zoneMask(cp,fx,fy){
  const W=PW,H=PH,wall=cp.wall;if(!wall)return null;let sx=fx|0,sy=fy|0;if(sx<0||sy<0||sx>=W||sy>=H)return null;let s0=sy*W+sx;
  if(wall[s0]){let f=-1;for(let r=1;r<10&&f<0;r++)for(let dy=-r;dy<=r&&f<0;dy++)for(let dx=-r;dx<=r;dx++){const xx=sx+dx,yy=sy+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&!wall[yy*W+xx]){f=yy*W+xx;break}}if(f<0)return null;s0=f}
  const m=new Uint8Array(W*H),q=new Int32Array(W*H);let h=0,tl=0;q[tl++]=s0;m[s0]=1;
  while(h<tl){const p=q[h++],xx=p%W;let n;
    if(xx>0&&!m[n=p-1]&&!wall[n]){m[n]=1;q[tl++]=n}if(xx<W-1&&!m[n=p+1]&&!wall[n]){m[n]=1;q[tl++]=n}
    if(p>=W&&!m[n=p-W]&&!wall[n]){m[n]=1;q[tl++]=n}if(p<W*H-W&&!m[n=p+W]&&!wall[n]){m[n]=1;q[tl++]=n}}
  for(let it=0;it<3;it++){const add=[];for(let p=W;p<W*H-W;p++)if(!m[p]&&wall[p]&&(m[p-1]===1||m[p+1]===1||m[p-W]===1||m[p+W]===1))add.push(p);for(const p of add)m[p]=1}
  return m}
function cFlood(cp,fx,fy,col){const m=zoneMask(cp,fx,fy);if(!m)return false;
  const W=PW,H=PH,img=cp.x.getImageData(0,0,W,H),d=img.data;
  if(isGl(col)){const td=glitTile(col).data;for(let p=0;p<W*H;p++)if(m[p]){const o=p*4,q=(((p/W|0)&127)*128+((p%W)&127))*4;d[o]=td[q];d[o+1]=td[q+1];d[o+2]=td[q+2];d[o+3]=255}}
  else{const [r,g,b]=cRgb(col);for(let p=0;p<W*H;p++)if(m[p]){const o=p*4;d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255}}
  cp.x.putImageData(img,0,0);return true}
function b64ab(ab){const u=new Uint8Array(ab);let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function abb64(b){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}
const inFrame=(()=>{try{return window.top!==window}catch(e){return true}})();
function saveFile(name,obj){const blob=new Blob([JSON.stringify(obj)],{type:"application/json"}),u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},4000)}
function recExport(){const o={club:"peluches-voz",v:1,clips:{}};RECMAP.forEach((ab,k)=>o.clips[k]=b64ab(ab));saveFile("voz-club-de-los-peluches.json",o)}
function recImport(file){const fr=new FileReader();fr.onload=()=>{try{const o=JSON.parse(fr.result);if(!o||o.club!=="peluches-voz")throw 0;let n=0;for(const k in o.clips){recPut(k,abb64(o.clips[k]));n++}renderRec(t("rec_imported",{n}))}catch(e){renderRec(t("p_bad"))}};fr.readAsText(file)}

/* ---------- generadores de ejercicios ---------- */
function objs(n,e,o){o=o||{};let h='<div class="objs '+(o.sm||n>10?"sm":"")+'">';for(let i=0;i<n;i++){if(i%5===0)h+=(i?"</div>":"")+'<div class="r5">';const x=o.cross&&i>=n-o.cross;h+=`<span class="ob ${x?"x":""}">${e}<i>${i+1+(o.from||0)}</i></span>`}return h+(n?"</div>":"")+"</div>"}
function frame(T10,n){let h='<div class="frame">',k=0;for(let i=0;i<T10;i++){if(i%5===0)h+=(i?"</div>":"")+'<div class="r5">';h+=i<n?'<span class="cell on"></span>':`<span class="cell"><i>${++k}</i></span>`}return h+"</div></div>"}
function numOpts(ans,k,min,max){const s=new Set([ans]);for(const d of shuffle([-1,1,-2,2,3,-3,4,5,-4,-5])){if(s.size>=k)break;const v=ans+d;if(v>=(min||0)&&(max==null||v<=max))s.add(v)}return [...s].sort((a,b)=>a-b).map(v=>({h:String(v),v}))}
const stepOpts=(ans,st,min)=>numOpts(ans/st,4,min||0).map(o=>({h:String(o.v*st),v:o.v*st}));
const Q=k=>({text:t(k),say:[[t(k),S.lang]]});
const eq=s=>`<div class="eq" style="flex-basis:100%;text-align:center">${s}</div>`;
function others(w,n){return shuffle(W.filter(x=>x!==w&&x.e!==w.e)).slice(0,n)}
function picOpts(w,n){return shuffle([w,...others(w,n-1)]).map(x=>({h:x.e,v:x.e,c:"pic2"}))}
function wordOpts(w,n,L,same){let o=shuffle(W.filter(x=>x!==w&&txt(x,L)!==txt(w,L)));if(same){const a=base(txt(w,L)[0]);o=o.filter(x=>base(txt(x,L)[0])===a).concat(o.filter(x=>base(txt(x,L)[0])!==a))}const seen=new Set([txt(w,L)]),r=[w];for(const x of o){if(r.length>=n)break;if(!seen.has(txt(x,L))){seen.add(txt(x,L));r.push(x)}}return shuffle(r).map(x=>({h:esc(cs(txt(x,L))),v:x.e,c:"wopt"}))}
const SKIPF={es:/^(h|ll|ch|qu)/,ca:/^(h|ll|ch|qu)/,en:/^(sh|ch|th|kn|ey)/};
const CONF=["bv","ckqzs","gj","iy"];
const ABC="abcdefgilmnoprstuv";
const COINS={100:["1 €","e1"],200:["2 €","e2"],10:["10","c10"],20:["20","c20"],50:["50","c50"],500:["5 €","b5"],1000:["10 €","b10"],2000:["20 €","b20"]};
const YN=()=>[{h:"👍",v:1,c:"pic2 yn yes"},{h:"👎",v:0,c:"pic2 yn no"}];
/* Vocabulario de inglés con dibujos: 1 escucha 3 dibujos · 2 escucha 4 · 3 ¿es esto…? sí/no · 4 escucha 6 · 5 lee la palabra */
function genVocab(id,l){
  const L=S.lang,list=EV[id].map(a=>({e:a[0],en:a[1]})),w=pick(list);
  const opts=n=>shuffle([w,...shuffle(list.filter(x=>x!==w)).slice(0,n-1)]).map(x=>({h:x.e,v:x.en,c:"pic2"}));
  if(l===3){const yes=Math.random()<.5,sh=yes?w:pick(list.filter(x=>x!==w));return{text:t("q_isit"),say:[[t("q_isit"),L],[w.en,"en"]],short:[[w.en,"en"]],key:"yn"+w.en+sh.en,vis:`<div class="pic">${sh.e}</div>`,opts:YN(),ans:yes?1:0,after:[[sh.en,"en"]]}}
  if(l===5)return{...Q("q_read"),key:"vr"+w.en,vis:`<div class="word">${esc(cs(w.en))}</div>`,opts:opts(4),ans:w.en,after:[[w.en,"en"]]};
  return{text:t("q_listen"),say:[[t("q_listen"),L],[w.en,"en"]],short:[[w.en,"en"]],key:"v"+w.en,vis:"",opts:opts(l===1?3:l===2?4:6),ans:w.en,after:[[w.en,"en"]]}}
const GEN={
count(l){
  if(l<=6){const [a,b]=[[1,3],[1,5],[3,7],[4,10],[6,15],[10,20]][l-1],n=R(a,b);return{...Q("q_count"),key:"c"+n,vis:objs(n,pick(FRUIT)),opts:numOpts(n,l<=2?3:4,1),ans:n,hint:1}}
  const st=l===11?pick([2,5,10]):l===9?-1:1,a=l===7?R(1,6):l===8?R(5,16):l===9?R(4,20):l===10?R(20,95):st*R(0,6),h=l===7?3:R(1,3),seq=[0,1,2,3].map(i=>a+i*st);
  return{...Q("q_series"),key:"cs"+a+"_"+st+"_"+h,vis:eq(seq.map((v,i)=>i===h?"?":v).join(" · ")),opts:numOpts(seq[h],4,0),ans:seq[h]}},
add(l){
  let a,b,ob=false;const sp=(lo,hi)=>{const s=R(lo,hi);a=R(1,s-1);b=s-a},sw=p=>{if(Math.random()<p)[a,b]=[b,a]};
  switch(l){
    case 1:a=R(1,4);b=1;ob=true;break;
    case 2:sp(2,5);ob=true;break;
    case 3:sp(4,7);ob=true;break;
    case 4:b=R(1,2);a=R(3,10-b);ob=true;break;
    case 5:sp(6,10);ob=true;break;
    case 6:sp(2,5);break;
    case 7:b=R(1,2);a=R(2,10-b);sw(.3);break;
    case 8:b=R(1,3);a=R(3,10-b);sw(.3);break;
    case 9:sp(6,10);break;
    case 10:a=b=R(1,5);break;
    case 11:a=R(1,9);b=10-a;break;
    case 12:{const s=R(5,10);a=R(1,s-1);return{...Q("q_series"),key:"am"+a+"_"+s,vis:eq(`${a} + ? = ${s}`),opts:numOpts(s-a,4,1),ans:s-a}}
    case 13:a=10;b=R(1,9);sw(.5);break;
    case 14:{const s=R(11,20);a=R(Math.max(2,s-10),Math.min(10,s-2));b=s-a;ob=true;break}
    case 15:a=b=R(6,10);break;
    case 16:{const s=R(11,18);a=R(Math.max(2,s-9),Math.min(9,s-2));b=s-a;break}
    case 17:{const o=R(0,7);a=R(1,8)*10+o;b=R(1,9-o);break}
    case 18:{const d=R(1,8);a=d*10;b=R(1,9-d)*10;break}
    case 19:{const u=R(1,8),v=R(1,9-u),d=R(1,7),e=R(1,8-d);a=d*10+u;b=e*10+v;break}
    default:{const d=R(1,8);a=d*10+R(1,9);b=R(1,9-d)*10}
  }
  const big=a+b>10,help=ob?"":a+b<=20?objs(Math.max(a,b),"🍎",{sm:big})+'<span class="op">+</span>'+objs(Math.min(a,b),"🍐",{from:Math.max(a,b),sm:big}):eq(`${a-a%10} + ${b-b%10} = ${a-a%10+b-b%10}`)+eq(`${a%10} + ${b%10} = ${a%10+b%10}`);
  return{...Q(ob?"q_add":"q_calc"),key:"a"+a+"+"+b,vis:(ob?objs(a,"🍎",{sm:big})+'<span class="op">+</span>'+objs(b,"🍐",{from:a,sm:big}):"")+eq(`${a} + ${b} = ?`),opts:numOpts(a+b,l<=2?3:4,1),ans:a+b,hint:ob,help}},
sub(l){
  let a,b,ob=false;
  switch(l){
    case 1:a=R(2,5);b=1;ob=true;break;
    case 2:a=R(2,5);b=R(1,a-1);ob=true;break;
    case 3:a=R(4,7);b=R(1,a-1);ob=true;break;
    case 4:b=R(1,2);a=R(5,10);ob=true;break;
    case 5:a=R(6,10);b=R(1,a-1);ob=true;break;
    case 6:a=R(2,5);b=R(1,a-1);break;
    case 7:b=R(1,2);a=R(3,10);break;
    case 8:b=R(1,3);a=R(4,10);break;
    case 9:a=R(6,10);b=R(1,a-1);break;
    case 10:a=10;b=R(1,9);break;
    case 11:a=R(11,20);b=R(1,5);ob=true;break;
    case 12:{const o=R(2,9);a=10+o;b=R(1,o);break}
    case 13:a=R(11,18);b=R(a-9,9);break;
    case 14:{const o=R(2,9);a=R(2,8)*10+o;b=R(1,o);break}
    case 15:{const d=R(2,9);a=d*10;b=R(1,d-1)*10;break}
    default:{const u=R(2,9),v=R(1,u),d=R(3,9),e=R(1,d-1);a=d*10+u;b=e*10+v}
  }
  const help=ob?"":a<=20?objs(a,"🍎",{cross:b,sm:a>10}):eq(`${a-a%10} − ${b-b%10} = ${a-a%10-(b-b%10)}`)+eq(`${a%10} − ${b%10} = ${a%10-b%10}`);
  return{...Q(ob?"q_sub":"q_calc"),key:"s"+a+"-"+b,vis:(ob?objs(a,pick(FRUIT),{cross:b}):"")+eq(`${a} − ${b} = ?`),opts:numOpts(a-b,l<=2?3:4,0),ans:a-b,hint:ob,help}},
cmp(l){
  const mx=[5,5,10,10,20,100,100][l-1],k=l===7?3:2,ob=l<=3;let v;do{const s=new Set();while(s.size<k)s.add(R(1,mx));v=[...s]}while(l===1&&Math.abs(v[0]-v[1])<2);
  const less=l>=3&&Math.random()<.5,e=pick(FRUIT);
  return{...Q(ob?(less?"q_less":"q_more"):(less?"q_min":"q_max")),key:"m"+v.join("_"),vis:"",opts:v.map(x=>({h:ob?objs(x,e):`<span class="word">${x}</span>`,v:x,c:"grp"})),ans:less?Math.min(...v):Math.max(...v),hint:ob}},
ten(l){
  if(l===11){const n=R(1,9)*10;return{...Q("q_ten100"),key:"t100_"+n,vis:eq(`${n} + ? = 100`),opts:stepOpts(100-n,10,1),ans:100-n}}
  const [lo,hi,e]=[[3,5,0],[4,6,0],[5,8,0],[6,10,0],[10,10,0],[5,10,1],[10,10,1],[11,15,0],[15,20,0],[11,20,1]][l-1],T10=R(lo,hi),n=R(Math.max(1,T10-9),T10-1);
  return{...Q("q_ten"+T10),key:"t"+T10+"_"+n,vis:e?eq(`${n} + ? = ${T10}`):frame(T10,n),opts:numOpts(T10-n,l<=2?3:4,1),ans:T10-n,hint:!e,help:e?frame(T10,n):""}},
pat(l){
  if(l===5){const st=pick([2,5,10,3]),a=st*R(0,4)+(st===3?1:0),seq=[0,1,2,3,4].map(i=>a+i*st);return{...Q("q_pat"),key:"pn"+a+"_"+st,vis:eq(seq.slice(0,4).join(" · ")+" · ?"),opts:numOpts(seq[4],4,0),ans:seq[4]}}
  const sh=shuffle(["🔴","🟦","⭐","💚","🔶","🟣"]),[A,B,C]=sh,unit=l===1?[A,B]:l===2?[A,B,C]:l===3?pick([[A,A,B],[A,B,B]]):pick([[A,A,B,B],[A,B,A,C],[A,B,B,C]]);
  const len=unit.length<=2?6:unit.length===3?7:9,seq=Array.from({length:len+1},(_,i)=>unit[i%unit.length]),set=[...new Set(unit)];if(set.length<3)set.push(sh[3]);
  return{...Q("q_pat"),key:"pt"+seq.join(""),vis:`<div class="pt">${seq.slice(0,len).map(e=>`<span>${e}</span>`).join("")}<span class="qm">?</span></div>`,opts:shuffle(set).map(e=>({h:e,v:e,c:"pic2"})),ans:seq[len]}},
line(l){
  const [mx,lab]=[[10,1],[10,5],[20,2],[20,5],[20,10]][l-1];let n;do{n=R(1,mx-1)}while(l>1&&n%lab===0);
  const x=v=>30+v/mx*540;let s=`<svg class="nl" viewBox="0 0 600 132" role="img" aria-label="0 – ${mx}"><line x1="30" y1="80" x2="570" y2="80" stroke="#2B2350" stroke-width="4" stroke-linecap="round"/>`;
  for(let v=0;v<=mx;v++){const big=v%lab===0;s+=`<line x1="${x(v)}" y1="${big?66:72}" x2="${x(v)}" y2="${big?94:88}" stroke="#2B2350" stroke-width="${big?4:2.500}"/>`;if(big&&v!==n)s+=`<text x="${x(v)}" y="120" text-anchor="middle" font-size="${mx===20&&lab<5?19:24}" font-weight="700" fill="#2B2350">${v}</text>`}
  s+=`<text x="${x(n)}" y="60" text-anchor="middle" font-size="42">🐸</text><text x="${x(n)}" y="124" text-anchor="middle" font-size="28" font-weight="700" fill="#FF6B8B">?</text></svg>`;
  return{...Q("q_line"),key:"nl"+mx+"_"+n,vis:s,opts:numOpts(n,l===1?3:4,0,mx),ans:n}},
money(l){
  let ps=[];
  if(l===1)ps=Array(R(1,5)).fill(100);
  else if(l===2)ps=Array(R(4,10)).fill(100);
  else if(l===3){let tot=0;const k=R(2,5);for(let i=0;i<k;i++){const c=pick([100,200]);if(tot+c<=1000){ps.push(c);tot+=c}}}
  else if(l===4){ps=[500];const k=R(1,3);for(let i=0;i<k;i++)ps.push(pick([100,200]))}
  else{ps=[1000];let tot=1000;const k=R(1,3);for(let i=0;i<k;i++){const c=pick([500,100,200]);if(tot+c<=2000){ps.push(c);tot+=c}}}
  ps.sort((a,b)=>b-a);const tot=ps.reduce((a,b)=>a+b,0)/100;
  return{...Q("q_money"),key:"mo"+ps.join("_"),vis:`<div class="coins">${ps.map(c=>`<span class="coin ${COINS[c][1]}">${COINS[c][0]}</span>`).join("")}</div>`,opts:numOpts(tot,l===1?3:4,1).map(x=>({h:x.v+" €",v:x.v,c:"wopt"})),ans:tot}},
clock(l){
  const h=R(1,12),m=l===1?0:l===2?30:pick([0,30]),f=(a,b)=>a+":"+String(b).padStart(2,"0"),nx=k=>((h-1+k)%12)+1;
  const ha=(h%12+m/60)*30,ma=m*6,pt=(ang,r)=>[(100+Math.sin(ang*Math.PI/180)*r).toFixed(1),(100-Math.cos(ang*Math.PI/180)*r).toFixed(1)];
  let s=`<svg class="ck" viewBox="0 0 200 200" role="img" aria-label="${f(h,m)}"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#7A5CFA" stroke-width="8"/>`;
  for(let i=1;i<=12;i++){const p=pt(i*30,72);s+=`<text x="${p[0]}" y="${+p[1]+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#2B2350">${i}</text>`}
  const hp=pt(ha,44),mp=pt(ma,66);s+=`<line x1="100" y1="100" x2="${hp[0]}" y2="${hp[1]}" stroke="#2B2350" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" x2="${mp[0]}" y2="${mp[1]}" stroke="#FF6B8B" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#2B2350"/></svg>`;
  const om=m===0?30:m===30?0:m===15?45:15,set=new Set([f(h,m)]);for(const c of [f(nx(1),m),f(h,om),f(nx(11),m),f(nx(6),m),f(nx(1),om)]){if(set.size>=4)break;set.add(c)}
  return{...Q("q_clock"),key:"ck"+h+"_"+m,vis:s,opts:shuffle([...set]).map(v=>({h:v,v,c:"wopt"})),ans:f(h,m)}},
first(l){
  const L=S.lang;if(L==="en"&&l>3)l=3;const last=l===4;
  const w=pick(W.filter(x=>{const s=txt(x,L);return last?/[a-z]/.test(base(s[s.length-1])):!SKIPF[L].test(s)})),wd=txt(w,L),a=base(last?wd[wd.length-1]:wd[0]);
  const grp=CONF.find(g=>g.includes(a))||"",pool=shuffle([...ABC].filter(c=>c!==a&&!grp.includes(c))).slice(0,l===1?2:l===3?4:3),k=last?"q_last":"q_first";
  return{text:t(k),say:[[t(k),L],[wd,L]],short:[[wd,L]],key:"f"+l+wd,vis:`<div class="pic">${w.e}</div>`,opts:shuffle([a,...pool]).map(c=>({h:cs(c),v:c})),ans:a}},
readw(l){
  const L=S.lang,w=pick(W.filter(x=>l>2||txt(x,L).length<=(l===1?4:6))),wd=txt(w,L);
  if(l>=4)return{...Q("q_pick"),key:"rw"+wd,vis:`<div class="pic">${w.e}</div>`,opts:wordOpts(w,l===4?3:4,L,l===5),ans:w.e,after:[[wd,L]]};
  return{...Q("q_read"),key:"r"+wd,vis:`<div class="word">${esc(cs(wd))}</div>`,opts:picOpts(w,l===3?4:3),ans:w.e,after:[[wd,L]]}},
syl(l){
  const L=S.lang,en=L==="en";const ok=x=>{const n=parts(x,L).length;return en?(l===1?n===3:l===2?n===4:n>=5&&n<=7):(l===1?n===2:l===2?n===3:n>=3)};
  const w=pick(W.filter(ok)),p=parts(w,L),wd=txt(w,L);let extra=[];const nx=en?(l===4?1:0):(l===3?1:l===4?2:0);
  if(nx){const pool=en?[...ABC].filter(c=>!p.includes(c)):[...new Set(W.filter(x=>x!==w).flatMap(x=>parts(x,L)))].filter(s=>!p.includes(s));extra=shuffle(pool).slice(0,nx)}
  return{kind:"order",text:t("q_syl"),say:[[t("q_syl"),L],[wd,L]],short:[[wd,L]],key:"y"+wd,vis:`<div class="pic">${w.e}</div>`,pieces:p,extra,after:[[wd,L]]}},
spell(l){
  const L=S.lang,[mn,mx]=[[2,3],[3,4],[3,4],[4,6],[5,8]][l-1];
  const w=pick(W.filter(x=>{const n=txt(x,L).length;return n<=mx&&n>=mn})),wd=txt(w,L),let_=[...wd];
  const extra=l===5?shuffle([...ABC].filter(c=>!let_.includes(c))).slice(0,2):[];
  return{kind:"order",text:t("q_spell"),say:[[t("q_spell"),L],[wd,L]],short:[[wd,L]],key:"p"+wd,vis:`<div class="pic">${w.e}</div>`,pieces:let_,extra,ghost:l<=2,after:[[wd,L]]}},
trace(l){
  if(l<=3){const c=pick([..."0123456789"]);return{kind:"path",...Q(l===1?"q_num":"q_numf"),key:"nu"+c+l,strokes:composeMay(c,DIGD),mode:l===1?0:l===2?1:2,one:1,after:[[c,S.lang]]}}
  const n=String(R(10,99));return{kind:"path",...Q("q_num"),key:"nu"+n,strokes:composeMay(n,DIGD),mode:1}},
listen(l){
  const w=pick(W),L=S.lang;
  if(l===4)return{...Q("q_en"),key:"le"+w.en,vis:`<div class="pic">${w.e}</div>`,opts:wordOpts(w,3,"en"),ans:w.e,after:[[w.en,"en"]]};
  if(l===3)return{...Q("q_read"),key:"l"+w.en,vis:`<div class="word">${esc(cs(w.en))}</div>`,opts:picOpts(w,3),ans:w.e,after:[[w.en,"en"]]};
  return{text:t("q_listen"),say:[[t("q_listen"),L],[w.en,"en"]],short:[[w.en,"en"]],key:"l"+w.en,vis:l===2?`<div class="word">${esc(cs(w.en))}</div>`:"",opts:picOpts(w,l===2?4:3),ans:w.e,after:[[w.en,"en"]]}},
e_num(l){
  const L=S.lang,mk=(x,key,opts,q)=>({text:t(q||"q_listen2"),say:[[t(q||"q_listen2"),L],[String(x),"en"]],short:[[String(x),"en"]],key,vis:"",opts,ans:x,after:[[String(x),"en"]]});
  if(l===1){const n=R(1,5);return mk(n,"n"+n,numOpts(n,3,1,5))}
  if(l===2){const n=R(1,10),s=new Set([n]);for(const d of shuffle([-1,1,-2,2,3,-3,4,-4])){if(s.size>=3)break;if(n+d>=1&&n+d<=10)s.add(n+d)}const e=pick(FRUIT);return mk(n,"ng"+n,shuffle([...s]).map(v=>({h:objs(v,e,{sm:true}),v,c:"grp"})),"q_counten")}
  if(l===3){const n=R(1,10);return mk(n,"n"+n,numOpts(n,4,1,10))}
  if(l===4){const n=R(11,20);return mk(n,"n"+n,numOpts(n,4,11,20))}
  if(l===5){const n=R(1,10)*10;return mk(n,"n"+n,numOpts(n/10,4,1,10).map(o=>({h:String(o.v*10),v:o.v*10})))}
  const n=R(21,99),s=new Set([n]),rv=(n%10)*10+Math.floor(n/10);if(rv>=10&&rv!==n)s.add(rv);for(const d of shuffle([10,-10,1,-1,20,-20])){if(s.size>=4)break;if(n+d>=10&&n+d<=99)s.add(n+d)}
  return mk(n,"n"+n,[...s].sort((a,b)=>a-b).map(v=>({h:String(v),v})))},
e_col(l){
  const L=S.lang,cmap=Object.fromEntries(COL),all=COL.map(c=>c[0]),sw=x=>`<span class="sw" style="background:${cmap[x]}"></span>`;
  const mk=(c,key,opts,q,vis,ans)=>({text:t(q),say:[[t(q),L],[c,"en"]],short:[[c,"en"]],key,vis:vis||"",opts,ans:ans==null?c:ans,after:[[c,"en"]]});
  if(l<=2){const pool=l===1?["red","blue","green","yellow"]:all,c=pick(pool),o=shuffle([c,...shuffle(pool.filter(x=>x!==c)).slice(0,l===1?2:3)]);return mk(c,"k"+c,o.map(x=>({h:sw(x),v:x})),"q_listen2")}
  if(l===3){const three=shuffle(Object.keys(COLOBJ)).slice(0,3),c=three[0];return mk(c,"ko"+c+three.join(""),shuffle(three).map(x=>({h:pick(COLOBJ[x]),v:x,c:"pic2"})),"q_colobj")}
  const c=pick(all),yes=Math.random()<.5,shown=yes?c:pick(all.filter(x=>x!==c)),it=mk(c,"ky"+c+shown,YN(),"q_isit",`<span class="sw big" style="background:${cmap[shown]}"></span>`,yes?1:0);it.after=[[shown,"en"]];return it},
e_anim(l){return genVocab("e_anim",l)},e_house(l){return genVocab("e_house",l)},e_food(l){return genVocab("e_food",l)},e_clo(l){return genVocab("e_clo",l)},e_body(l){return genVocab("e_body",l)}
};

/* ---------- motor de juego ---------- */
function startLevel(id,l){
  const g=gs(id),n=lenOf(id),c=g.cur&&g.cur.l===l&&g.cur.i<n?g.cur:{l,i:0,f:0};
  G={id,l,n,i:c.i,first:c.f,nf:c.nf|0,nn:c.nn|0,i0:c.i,last:"",lastQ:"",lock:false,tries:0,item:null,run:0,earned:0};curWorld=worldOf(id);
  if(!sessionT0)sessionT0=Date.now();nextItem();
}
const trkPos=i=>(5+86*i/G.n)+"%";
function nextItem(){
  if(G.i>=G.n)return endLevel();
  const tr=tierOf(G.id,G.l),fst=(G.l-1)%PER(G.id)===0,lv=tr>1&&((fst&&G.i<Math.ceil(G.n/5))||Math.random()<.1)?tr-1:tr;let it,k=0;do{it=GEN[G.id](lv)}while(it.key===G.last&&++k<8);
  it.rev=lv<tr;it.aud=!it.vis&&it.kind!=="path"&&!!(it.short&&it.short.length);G.help=0;
  const full=G.i===G.i0||it.text!==G.lastQ;G.item=it;G.last=it.key;G.lastQ=it.text;G.tries=0;G.lock=false;view="game";
  let h=`<div class="row"><button class="ic" data-a="map" data-v="${G.id}" aria-label="${t("tomap")}">${IC.back}</button><span class="badge lv">${t("level")} ${G.l}</span><span class="badge" id="cnt">${G.i+1}/${G.n}</span><span class="sp"></span><span class="badge" id="sc">${COIN} ${S.coins}</span><button class="ic" data-a="rep" aria-label="${t("listen")}">${IC.spk}</button></div>`;
  h+=`<div class="trk"><i id="bar" style="width:${trkPos(G.i)}"></i><span class="tme" id="tme" style="left:${trkPos(G.i)}">${plush(me())}</span><span class="goal" id="goal">💰</span></div>`;
  h+=`<div class="st stage" id="stage"><div class="q">${esc(it.text)}</div>`;
  if(it.vis)h+=`<div class="vis">${it.vis}</div>`;
  if(it.kind==="order"){
    h+=`<div class="slots">${it.pieces.map(p=>`<span class="slot">${it.ghost?esc(cs(p)):""}</span>`).join("")}</div><div class="opts">${shuffle([...it.pieces,...it.extra]).map(p=>`<button class="opt" data-a="piece" data-v="${esc(p)}">${esc(cs(p))}</button>`).join("")}</div>`;
  }else if(it.kind==="path"){
    h+=`<div class="trp ${it.lig?"lig":""}"><canvas id="tp0" width="1000" height="560"></canvas><canvas id="tp1" width="1000" height="560"></canvas></div><div class="note" id="note"></div>${it.mode<2?`<button class="pill" data-a="tdemo">👀 ${t("tr_demo")}</button>`:""}`;
  }else if(it.kind==="trace"){
    h+=`<div class="trace"><canvas id="cv0" width="400" height="400"></canvas><canvas id="cv1" width="400" height="400"></canvas></div><div class="note" id="note"></div><button class="pill" data-a="clr">${t("clear")}</button>`;
  }else{
    h+=`<div class="opts${it.opts.length===6?" six":""}">${it.opts.map((o,i)=>`<button class="opt ${o.c||""}" data-a="opt" data-i="${i}">${o.h}</button>`).join("")}</div>`;
  }
  app.innerHTML=h+"</div>";G.pos=0;
  TP=null;if(it.kind==="trace")setupTrace(it.glyph);if(it.kind==="path")setupPath(it);
  if(!S.voice&&it.aud)say(it.short,true);else say(full?it.say:(it.short||[]));
}
function good(el){
  const g=gs(G.id),ft=G.tries===0,gain=ft?2:1;G.lock=true;
  if(ft){G.first++;G.run++}else G.run=0;
  if(!G.item.rev){G.nn++;if(ft)G.nf++}
  S.coins+=gain;G.earned+=gain;g.cur={l:G.l,i:G.i+1,f:G.first,nf:G.nf,nn:G.nn};save();
  if(G.i+1>=G.n)finishLevel();
  const box=(el||document.getElementById("stage")||app).getBoundingClientRect();burst(box.left+box.width/2,box.top+box.height/2,40);SND.ok();
  const tm=document.getElementById("tme"),bar=document.getElementById("bar"),sc=document.getElementById("sc");
  if(tm){tm.style.left=trkPos(G.i+1);const p=tm.querySelector("svg");if(p)p.classList.add("hop")}
  if(bar)bar.style.width=trkPos(G.i+1);
  if(sc){sc.innerHTML=COIN+" "+S.coins;sc.classList.add("bump")}
  if(G.i+1>=G.n){const gl=document.getElementById("goal");if(gl)gl.classList.add("hop")}
  const pr=pick(PRAISE[S.lang]);flo(pr);if([3,5,10,15,20].includes(G.run))setTimeout(()=>flo(t("combo",{n:G.run}),"b"),250);
  say([[pr,S.lang],...(G.item.after||[])]);
  const m=G;setTimeout(()=>{if(G!==m||view!=="game")return;G.i++;nextItem()},(G.item.after?1700:1000));
}
/* fallos: 1º señalar dónde mirar · 2º guiar un paso (ayuda visual o quitar una respuesta que no es) · 3º enseñar la buena */
function bad(el,msg){
  G.tries++;SND.no();if(el){el.classList.remove("bad");void el.offsetWidth;el.classList.add("bad")}
  const st=document.getElementById("stage"),it=G.item;
  if(msg||!it||it.kind==="path"||it.kind==="trace"||!st){if(G.tries===1||msg)say([[t(msg||"oops"),S.lang]]);return}
  const optBtns=()=>[...document.querySelectorAll('[data-a="opt"]')].filter(b=>!b.classList.contains("gone"));
  const isAns=b=>it.opts[+b.dataset.i].v===it.ans;
  if(G.tries===1){if(it.hint&&!st.classList.contains("hint")){st.classList.add("hint");say([[t("hintc"),S.lang]])}else say([[t("oops"),S.lang]]);return}
  if(G.tries===2){
    if(it.help){const q=st.querySelector(".q");if(q&&!st.querySelector(".help")){q.insertAdjacentHTML("afterend",`<div class="help vis">${it.help}</div>`);st.classList.add("hint")}say([[t("help_look"),S.lang]]);return}
    if(it.kind==="order"){const s2=document.querySelectorAll(".slot")[G.pos];if(s2&&!s2.textContent){s2.textContent=cs(it.pieces[G.pos]);s2.classList.add("ghost")}say([[t("help_less"),S.lang]]);return}
    const wrong=optBtns().filter(b=>!isAns(b));if(wrong.length>1){const x=pick(wrong);x.classList.add("gone");x.disabled=true;say([[t("help_less"),S.lang]])}else say([[t("oops"),S.lang]]);return}
  if(it.kind==="order"){const nx=[...document.querySelectorAll('[data-a="piece"]')].find(b=>!b.classList.contains("gone")&&b.dataset.v===it.pieces[G.pos]);if(nx)nx.classList.add("reveal")}
  else{const ok=optBtns().find(isAns);if(ok)ok.classList.add("reveal")}
  say([[t("help_show"),S.lang]]);
}
/* cierre del nivel: se guarda en el momento del último acierto (aunque salga enseguida). Las estrellas se calculan solo
   con las preguntas nuevas del nivel (las de repaso no cuentan): 70 % a la primera para pasar, 80 % dos, 90 % tres. */
function finishLevel(){
  if(G.res)return G.res;
  const g=gs(G.id),n=G.n,f=G.first,r=G.nn?G.nf/G.nn:f/n,stars=r>=.9?3:r>=.8?2:r>=.7?1:0,prev=g.done[G.l-1]||0,bonus=stars*5;
  g.tot+=n;g.ok+=f;g.cur=null;S.coins+=bonus;
  let pk=null,tro=0,nd=null;if(stars){if(!prev){const before=pOpen().size;S.dun=(S.dun|0)+1;if(pOpen().size>before)nd=PORD[before]}g.done[G.l-1]=Math.max(prev,stars);if(stars===3&&prev<3)pk=drawStickers(1)}
  {const nt=trOf(G.id);if(nt>(S.tro[G.id]|0)){S.tro[G.id]=nt;tro=nt;S.coins+=TROC[nt]}}
  save();return G.res={n,f,stars,prev,bonus,pk,tro,nd}}
function endLevel(){
  const {n,f,stars,prev,bonus,pk,tro,nd}=finishLevel();view="end";
  const rest=S.limit>0&&sessionT0&&Date.now()-sessionT0>=S.limit*60000,hasNext=stars&&G.l<MAXL[G.id];
  let h=`<div class="st stage end"><div class="stars3">${[1,2,3].map(k=>`<span class="${k<=stars?"f":""}" style="animation-delay:${k*.25}s">★</span>`).join("")}</div>${plush(me(),"hop")}<h1>${esc(t(stars?"lvl_pass":"lvl_fail"))}</h1><div class="row" style="justify-content:center"><span class="badge lv">${t("level")} ${G.l}</span><span class="badge">${f}/${n}</span><span class="badge big2">+${G.earned+bonus} ${COIN}</span></div>${pk?`<div class="packres">${pk.res.map(stCard).join("")}</div>${pk.done.map(collBanner).join("")}`:""}${tro?`<div class="trob"><span class="ti">${TROPH[tro]}</span><span>${esc(t("tro_new",{n:t("tro"+tro)}))}</span><span class="badge">+${TROC[tro]} ${COIN}</span></div>`:""}${nd?`<button class="trob" data-a="cpage" data-v="${nd}"><span class="ti">🖍️</span><span>${esc(t("dib_new",{n:PG(nd).n[S.lang]}))}</span></button>`:""}`;
  if(rest){h+=`<div class="q">${esc(t("rest"))}</div><div class="row" style="justify-content:center"><button class="big" data-a="home">${t("home")}</button></div>`;sessionT0=0}
  else h+=`<div class="row" style="justify-content:center">${hasNext?`<button class="big" data-a="lvl" data-id="${G.id}" data-v="${G.l+1}">${t("next")}</button>`:`<button class="big" data-a="lvl" data-id="${G.id}" data-v="${G.l}">${t("again")}</button>`}${hasNext?`<button class="pill" data-a="lvl" data-id="${G.id}" data-v="${G.l}">${t("again")}</button>`:""}<button class="pill" data-a="map" data-v="${G.id}">${t("tomap")}</button><button class="pill" data-a="shop">🛍️ ${t("shop")}</button></div>`;
  app.innerHTML=h+"</div>";
  if(stars){SND.win();[.2,.5,.8].forEach((x,i)=>setTimeout(()=>burst(innerWidth*x,innerHeight*.45,45),i*220))}
  say([[t(stars?"lvl_pass":"lvl_fail"),S.lang],...(stars?[[t("gift"),S.lang]]:[]),...(tro?[[t("tro_v"),S.lang]]:[]),...(nd?[[t("dib_v"),S.lang]]:[]),...(pk&&pk.done.length?[[t("coll_done_v"),S.lang]]:[]),...(rest?[[t("rest"),S.lang]]:[])]);
}

/* ---------- repasar letras ---------- */
let TR=null;
function setupTrace(g){
  const c0=document.getElementById("cv0"),c1=document.getElementById("cv1");if(!c0||!c1)return;
  const core=document.createElement("canvas"),tol=document.createElement("canvas");core.width=core.height=tol.width=tol.height=400;
  TR={g,c1,core,tol,down:false,warned:false,fs:290};
  const fam='Andika, "Arial Rounded MT Bold", Verdana, sans-serif';
  const draw=()=>{
    const m0=c0.getContext("2d");m0.font="700 100px "+fam;const fs=Math.min(290,Math.floor(34000/Math.max(1,m0.measureText(g).width)));TR.fs=fs;
    const put=(cv,fill,stroke,lw,dash)=>{const x=cv.getContext("2d");x.clearRect(0,0,400,400);x.font=`700 ${fs}px ${fam}`;x.textAlign="center";x.textBaseline="alphabetic";x.lineJoin="round";const m=x.measureText(g);const y=200+((m.actualBoundingBoxAscent||fs*.7)-(m.actualBoundingBoxDescent||0))/2;x.setLineDash(dash||[]);if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.strokeText(g,200,y)}if(fill){x.fillStyle=fill;x.fillText(g,200,y)}};
    put(c0,"#E3DCFB","#7A5CFA",3,[8,8]);put(core,"#000");put(tol,"#000","#000",Math.max(28,40*fs/290));
  };
  draw();try{document.fonts.load("700 290px Andika").then(()=>{if(TR&&TR.g===g&&!TR.down)draw()}).catch(()=>{})}catch(e){}
  const x1=c1.getContext("2d");x1.lineCap="round";x1.lineJoin="round";x1.strokeStyle="#FF6B8B";
  const pos=e=>{const r=c1.getBoundingClientRect();return[(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*400/r.height]};
  let last=null;
  c1.addEventListener("pointerdown",e=>{if(G.lock)return;e.preventDefault();try{c1.setPointerCapture(e.pointerId)}catch(_){ }TR.down=true;x1.lineWidth=Math.max(20,32*TR.fs/290);last=pos(e);x1.beginPath();x1.moveTo(last[0],last[1]);x1.lineTo(last[0]+.1,last[1]+.1);x1.stroke()});
  c1.addEventListener("pointermove",e=>{if(!TR||!TR.down)return;e.preventDefault();const p=pos(e);x1.beginPath();x1.moveTo(last[0],last[1]);x1.lineTo(p[0],p[1]);x1.stroke();last=p});
  const up=()=>{if(!TR||!TR.down)return;TR.down=false;checkTrace()};
  c1.addEventListener("pointerup",up);c1.addEventListener("pointercancel",up);
}
function traceScore(paint,core,tol){let cn=0,ch=0,pn=0,po=0;for(let i=3;i<paint.length;i+=16){const p=paint[i]>40;if(core[i]>128){cn++;if(p)ch++}if(p){pn++;if(tol[i]<40)po++}}return{cover:cn?ch/cn:0,spill:pn?po/pn:0}}
function checkTrace(){
  if(!TR||!G||G.lock)return;
  const d=c=>c.getContext("2d").getImageData(0,0,400,400).data;
  const r=traceScore(d(TR.c1),d(TR.core),d(TR.tol)),n=document.getElementById("note");
  if(r.spill>.3){if(n)n.textContent=t("inside");if(!TR.warned){TR.warned=true;bad(null,"inside")}}
  else if(r.cover>=.72){if(n)n.textContent="";good(TR.c1)}
  else if(n)n.textContent=r.cover>.35?t("more"):"";
}

/* Trazos de letra ligada (modelo escolar español de Playwrite España, OFL) y de mayúsculas de palo. Unidades: altura de la x = 100, línea base y=0, y hacia abajo. a = avance, b = trazos del cuerpo en orden, e = puntos, tildes, acentos y palito de la t (se hacen al final). */
const LIGD={"a":{"a":116,"b":[[85,-87,76,-89,71,-91,62,-93,50,-94,45,-93,37,-90,29,-82,26,-79,23,-72,20,-64,20,-61,20,-58,20,-37,23,-25,28,-16,34,-10,43,-7,50,-7,57,-7,66,-11,70,-14,76,-21,85,-25,85,-87,85,-25,87,-12,88,-9,91,-7,96,-6,105,-7,108,-9,111,-12]],"e":[]},"b":{"a":124,"b":[[-9,-6,-1,-8,4,-10,12,-16,19,-23,23,-29,29,-31,31,-33,31,-49,33,-58,30,-60,30,-158,31,-170,34,-180,36,-183,40,-186,45,-187,49,-187,53,-186,57,-183,59,-181,61,-173,62,-159,60,-132,57,-113,53,-93,47,-74,42,-63,33,-58,31,-49,30,-32,33,-30,35,-22,39,-16,45,-10,50,-7,59,-6,69,-7,76,-9,83,-13,89,-20,95,-29,99,-40,101,-52,102,-73,100,-73,100,-75,99,-84,97,-88,91,-95,88,-97,85,-98,78,-96,74,-93,73,-87,74,-82,79,-77,84,-74,91,-73,102,-73,103,-74,109,-74,113,-76,124,-82]],"e":[]},"c":{"a":97,"b":[[81,-82,72,-90,62,-93,47,-93,37,-90,30,-84,25,-77,23,-73,20,-61,19,-45,20,-32,26,-20,33,-12,41,-8,52,-6,56,-6,65,-7,74,-12,78,-14,84,-21]],"e":[]},"d":{"a":117,"b":[[86,-87,75,-89,73,-91,63,-93,50,-94,40,-91,33,-87,29,-82,25,-77,22,-71,20,-64,19,-52,19,-43,20,-32,23,-25,27,-18,33,-12,40,-8,43,-7,50,-7,57,-7,65,-10,72,-15,76,-21,85,-25,86,-185,85,-27,86,-22,86,-17,88,-10,93,-7,97,-6,105,-7,108,-9,111,-12]],"e":[]},"e":{"a":83,"b":[[-9,-6,2,-7,12,-10,26,-17,30,-20,33,-21,45,-32,53,-41,56,-47,60,-56,62,-64,62,-73,61,-80,59,-86,53,-91,47,-93,38,-94,32,-93,28,-91,25,-87,19,-78,18,-73,17,-59,18,-47,21,-38,27,-27,27,-23,30,-20,33,-20,35,-18,36,-16,41,-12,47,-8,55,-7,62,-7,69,-9,76,-13,85,-21]],"e":[]},"f":{"a":75,"b":[[-10,-6,-1,-8,5,-11,13,-16,20,-24,30,-27,30,-28,31,-46,33,-55,31,-58,31,-166,33,-174,35,-180,39,-185,43,-187,49,-187,53,-186,55,-185,59,-181,61,-176,62,-168,62,-146,61,-141,61,-131,59,-123,58,-114,53,-93,51,-87,50,-81,42,-61,41,-60,33,-56,31,-46,31,-30,30,-28,31,-27,31,-5,30,6,31,52,29,67,27,73,22,81,16,86,10,87,1,87,-2,85,-7,79,-9,72,-9,60,-7,47,0,35,7,24,20,10,30,7,31,-5,41,-8,52,-16,62,-23,63,-24]],"e":[]},"g":{"a":116,"b":[[85,-87,74,-89,69,-92,60,-94,50,-94,45,-93,37,-90,32,-86,26,-79,22,-71,20,-58,19,-43,20,-32,24,-22,28,-16,31,-13,38,-8,47,-7,57,-7,63,-9,67,-12,72,-16,75,-21,85,-25,85,-87,85,51,83,65,81,72,76,79,71,84,65,87,53,87,48,86,44,83,41,80,39,77,37,67,39,53,45,41,52,32,63,22,73,14,78,13,85,11,85,2,97,0,107,-6,112,-8]],"e":[]},"h":{"a":126,"b":[[-11,-6,-3,-8,3,-12,8,-17,13,-25,20,-38,29,-43,30,-48,30,-66,32,-73,40,-77,47,-87,49,-90,51,-102,56,-118,61,-140,61,-148,62,-152,62,-168,61,-176,58,-182,53,-186,46,-187,41,-186,36,-182,33,-175,31,-165,30,-74,32,-73,32,-72,30,-66,30,-48,29,-45,29,-43,30,-42,30,-9,30,-42,29,-43,29,-45,30,-48,30,-66,32,-73,41,-78,46,-85,49,-90,49,-92,49,-91,50,-90,68,-94,75,-94,80,-93,84,-91,89,-87,93,-80,95,-69,95,-21,96,-14,98,-11,101,-7,104,-7,113,-7,119,-10]],"e":[]},"i":{"a":56,"b":[[25,-92,25,-21,26,-14,27,-11,30,-8,33,-7,43,-7,47,-9,50,-12]],"e":[]},"j":{"a":59,"b":[[29,-92,29,55,27,67,26,73,22,80,18,84,12,87,3,87,-3,85,-7,80,-10,75,-11,66,-8,51,-3,38,4,28,17,15,29,11,29,2,40,0,54,-9]],"e":[]},"k":{"a":105,"b":[[-11,-6,-3,-8,3,-12,8,-17,14,-26,20,-38,29,-43,30,-48,30,-64,32,-70,33,-72,41,-75,47,-85,49,-87,48,-88,49,-97,51,-101,56,-117,61,-140,61,-148,62,-152,62,-168,61,-176,58,-183,53,-186,46,-187,40,-186,36,-182,33,-175,31,-165,30,-73,32,-71,30,-64,30,-48,29,-45,29,-43,30,-42,30,-9,30,-42,29,-43,29,-45,30,-48,30,-64,32,-70,33,-72,41,-75,49,-87,56,-88,62,-92,70,-93,74,-93,78,-93,83,-88,84,-86,85,-77,84,-73,81,-67,77,-62,67,-56,58,-52,49,-50,46,-47,42,-48,46,-47,47,-41,58,-27,68,-16,76,-9,84,-7,94,-7,99,-10,105,-15]],"e":[]},"l":{"a":73,"b":[[-9,-6,-1,-8,4,-10,12,-16,20,-25,29,-28,30,-29,30,-47,33,-57,33,-58,30,-60,31,-166,32,-174,34,-180,37,-184,40,-186,45,-187,52,-187,55,-185,59,-181,60,-176,61,-173,62,-161,60,-132,55,-103,47,-74,42,-63,33,-58,32,-56,30,-47,30,-32,29,-28,30,-27,31,-14,32,-11,36,-7,39,-7,48,-7,53,-9,55,-12]],"e":[]},"m":{"a":184,"b":[[-5,-72,-5,-74,-4,-79,-4,-81,-1,-87,3,-91,10,-93,19,-93,22,-91,26,-87,28,-81,29,-74,30,-73,30,-8,30,-73,38,-77,41,-82,47,-87,53,-92,63,-94,71,-94,75,-93,81,-91,87,-84,90,-79,90,-76,92,-74,92,-8,92,-74,99,-78,108,-87,114,-91,125,-94,133,-94,138,-93,144,-90,148,-86,152,-79,153,-73,153,-21,154,-14,156,-11,159,-7,162,-7,167,-7,174,-8,179,-12]],"e":[]},"n":{"a":125,"b":[[-5,-72,-5,-74,-4,-79,-4,-81,-1,-87,3,-91,7,-93,16,-93,22,-92,26,-87,28,-81,29,-74,30,-73,30,-8,30,-73,38,-77,40,-80,46,-86,52,-90,55,-92,65,-94,73,-94,81,-92,86,-89,89,-85,92,-79,93,-73,94,-21,95,-14,96,-12,99,-8,101,-7,107,-7,115,-8,117,-10,120,-13]],"e":[]},"ñ":{"a":125,"b":[[-5,-72,-5,-74,-4,-79,-4,-81,-1,-87,3,-91,7,-93,16,-93,22,-92,26,-87,28,-81,29,-74,30,-73,30,-8,30,-73,38,-77,40,-80,46,-86,52,-90,55,-92,65,-94,73,-94,81,-92,86,-89,89,-85,92,-79,93,-73,94,-21,95,-14,96,-12,99,-8,101,-7,107,-7,115,-8,117,-10,120,-13]],"e":[[90,-145,88,-137,86,-134,83,-132,79,-131,73,-131,69,-133,55,-143,50,-145,45,-145,41,-144,38,-141,36,-137,34,-131,35,-130]]},"o":{"a":110,"b":[[36,-80,35,-80,27,-78,24,-73,21,-67,20,-61,19,-53,19,-46,20,-35,25,-23,28,-19,35,-12,44,-7,53,-6,57,-6,66,-7,71,-10,76,-13,81,-18,85,-25,88,-33,90,-44,90,-56,88,-65,88,-69,87,-71,86,-71,83,-68,64,-65,56,-65,47,-67,42,-69,38,-73,37,-79,36,-80,36,-81,39,-87,42,-91,50,-93,58,-94,66,-93,71,-90,76,-87,81,-81,83,-78,84,-74,86,-72,90,-75,95,-77,107,-86]],"e":[]},"p":{"a":118,"b":[[26,-93,26,-75,27,-75,26,-71,26,85,26,-71,27,-75,35,-79,42,-87,47,-89,54,-93,61,-94,69,-94,75,-93,80,-90,86,-84,89,-77,90,-70,90,-53,89,-51,88,-45,86,-32,85,-26,86,-16,87,-13,92,-8,98,-7,108,-7,112,-9,115,-12]],"e":[]},"q":{"a":120,"b":[[79,-89,75,-89,73,-91,63,-93,50,-94,41,-92,33,-87,27,-80,22,-71,20,-58,19,-43,20,-32,23,-25,27,-18,33,-12,35,-10,43,-7,50,-7,58,-7,68,-12,74,-18,76,-21,85,-25,86,-87,79,-89,86,-87,86,86]],"e":[]},"r":{"a":106,"b":[[-10,-6,0,-8,3,-11,10,-19,16,-31,21,-47,25,-73,25,-82,26,-85,26,-88,22,-98,22,-100,22,-98,26,-88,26,-85,38,-86,51,-90,62,-92,70,-91,75,-87,77,-77,77,-61,75,-31,75,-18,76,-12,80,-8,83,-7,93,-7,95,-8,100,-12]],"e":[]},"s":{"a":102,"b":[[-10,-6,-2,-8,5,-12,10,-18,17,-29,21,-38,27,-53,33,-75,37,-78,36,-93,40,-100,36,-93,37,-78,42,-76,49,-69,68,-55,73,-50,77,-46,80,-40,81,-28,80,-22,78,-15,73,-10,66,-7,61,-6,50,-6,41,-8,33,-12]],"e":[]},"t":{"a":72,"b":[[30,-132,30,-26,31,-17,33,-12,36,-8,42,-7,47,-7,54,-8,59,-11,63,-15]],"e":[[10,-90,59,-90]]},"u":{"a":120,"b":[[25,-91,25,-29,27,-20,30,-14,33,-12,39,-8,45,-7,54,-7,62,-8,69,-11,73,-14,79,-22,88,-26,88,-91,88,-26,89,-25,89,-14,91,-10,94,-7,98,-6,101,-6,109,-8,114,-12]],"e":[]},"v":{"a":112,"b":[[1,-89,-1,-87,-4,-81,-4,-79,-5,-74,-5,-72,-5,-74,-4,-79,-4,-81,-1,-87,3,-91,7,-93,16,-93,22,-92,26,-87,28,-81,29,-73,29,-40,30,-33,32,-23,35,-17,40,-11,46,-8,54,-6,63,-7,72,-9,74,-11,81,-18,86,-27,88,-35,90,-43,90,-73,88,-74,87,-83,84,-90,80,-95,76,-97,69,-97,67,-96,64,-94,63,-93,62,-87,64,-81,67,-78,70,-76,77,-73,91,-73,92,-74,100,-75,112,-81,113,-83,114,-85]],"e":[]},"w":{"a":165,"b":[[2,-89,0,-87,-3,-81,-4,-72,-3,-80,0,-87,4,-91,7,-93,11,-93,20,-93,24,-91,27,-87,29,-81,30,-73,30,-38,31,-30,33,-19,36,-13,40,-9,43,-7,48,-6,56,-6,61,-7,69,-10,74,-15,79,-22,86,-26,86,-91,85,-27,88,-23,89,-19,91,-15,96,-9,100,-7,107,-6,120,-7,128,-12,133,-17,138,-25,140,-32,142,-41,143,-54,143,-73,141,-74,140,-83,139,-87,135,-93,132,-96,129,-97,122,-97,120,-96,117,-94,116,-93,115,-87,117,-80,122,-76,130,-73,141,-73,143,-73,145,-74,153,-75,158,-77,166,-82]],"e":[]},"x":{"a":119,"b":[[16,-68,17,-69,20,-80,24,-87,29,-92,31,-93,37,-94,43,-94,50,-92,56,-86,60,-78,62,-71,66,-68,66,-62,65,-34,61,-32,59,-30,56,-21,53,-15,49,-11,42,-7,37,-6,30,-7,26,-8,22,-11,18,-16,15,-20],[113,-73,114,-75,110,-85,108,-88,103,-93,100,-94,93,-94,87,-93,84,-91,77,-83,73,-77,73,-73,66,-68,65,-34,69,-31,72,-22,77,-13,82,-9,88,-7,94,-6,100,-7,104,-8,112,-15,114,-20]],"e":[]},"y":{"a":119,"b":[[25,-92,25,-35,26,-26,27,-20,29,-16,33,-12,39,-8,45,-7,54,-7,64,-9,69,-11,73,-15,79,-22,88,-26,88,-92,88,51,87,62,85,70,82,76,79,80,73,84,67,87,57,87,53,86,48,84,43,78,41,73,40,66,41,57,43,52,46,45,51,36,54,32,65,22,77,13,88,11,88,3,100,0,109,-6,115,-8]],"e":[]},"z":{"a":92,"b":[[19,-90,69,-91,71,-90,77,-92,70,-90,68,-80,25,-20,23,-11,24,-10,78,-9]],"e":[]},"á":{"a":116,"b":[[85,-87,76,-89,71,-91,62,-93,50,-94,45,-93,37,-90,29,-82,26,-79,23,-72,20,-64,20,-61,20,-58,20,-37,23,-25,28,-16,34,-10,43,-7,50,-7,57,-7,66,-11,70,-14,76,-21,85,-25,85,-87,85,-25,87,-12,88,-9,91,-7,96,-6,105,-7,108,-9,111,-12]],"e":[[71,-153,49,-124]]},"à":{"a":116,"b":[[85,-87,76,-89,71,-91,62,-93,50,-94,45,-93,37,-90,29,-82,26,-79,23,-72,20,-64,20,-61,20,-58,20,-37,23,-25,28,-16,34,-10,43,-7,50,-7,57,-7,66,-11,70,-14,76,-21,85,-25,85,-87,85,-25,87,-12,88,-9,91,-7,96,-6,105,-7,108,-9,111,-12]],"e":[[43,-154,42,-152,63,-124]]},"é":{"a":83,"b":[[-9,-6,2,-7,12,-10,26,-17,30,-20,33,-21,45,-32,53,-41,56,-47,60,-56,62,-64,62,-73,61,-80,59,-86,53,-91,47,-93,38,-94,32,-93,28,-91,25,-87,19,-78,18,-73,17,-59,18,-47,21,-38,27,-27,27,-23,30,-20,33,-20,35,-18,36,-16,41,-12,47,-8,55,-7,62,-7,69,-9,76,-13,85,-21]],"e":[[54,-153,33,-124]]},"è":{"a":83,"b":[[-9,-6,2,-7,12,-10,26,-17,30,-20,33,-21,45,-32,53,-41,56,-47,60,-56,62,-64,62,-73,61,-80,59,-86,53,-91,47,-93,38,-94,32,-93,28,-91,25,-87,19,-78,18,-73,17,-59,18,-47,21,-38,27,-27,27,-23,30,-20,33,-20,35,-18,36,-16,41,-12,47,-8,55,-7,62,-7,69,-9,76,-13,85,-21]],"e":[[27,-154,26,-152,47,-124]]},"í":{"a":56,"b":[[25,-91,25,-21,26,-14,27,-11,30,-8,33,-7,43,-7,47,-9,50,-12]],"e":[[40,-153,18,-124]]},"ï":{"a":56,"b":[[25,-91,25,-21,26,-14,27,-11,30,-8,33,-7,43,-7,47,-9,50,-12]],"e":[]},"ó":{"a":110,"b":[[70,-91,66,-93,58,-94,48,-93,42,-91,39,-87,36,-80,28,-78,26,-76,21,-67,20,-61,19,-53,20,-41,22,-29,28,-19,35,-12,40,-9,48,-7,57,-6,66,-7,74,-12,81,-18,85,-24,88,-32,90,-44,90,-56,88,-65,88,-69,86,-71,84,-74,83,-78,79,-84,74,-88,70,-91,74,-88,79,-84,82,-80,84,-74,86,-72,90,-75,93,-76,98,-79,109,-87,95,-77,90,-75,83,-68,64,-65,52,-65,47,-67,42,-69,38,-73,37,-79,36,-80]],"e":[[69,-153,47,-124]]},"ò":{"a":110,"b":[[70,-91,66,-93,58,-94,48,-93,42,-91,39,-87,36,-80,28,-78,26,-76,21,-67,20,-61,19,-53,20,-41,22,-29,28,-19,35,-12,40,-9,48,-7,57,-6,66,-7,74,-12,81,-18,85,-24,88,-32,90,-44,90,-56,88,-65,88,-69,86,-71,84,-74,83,-78,79,-84,74,-88,70,-91,74,-88,79,-84,82,-80,84,-74,86,-72,90,-75,93,-76,98,-79,109,-87,95,-77,90,-75,83,-68,64,-65,52,-65,47,-67,42,-69,38,-73,37,-79,36,-80]],"e":[[41,-154,41,-152,62,-124]]},"ú":{"a":120,"b":[[25,-91,25,-29,27,-20,30,-14,33,-12,39,-8,45,-7,54,-7,62,-8,69,-11,73,-14,79,-22,88,-26,88,-91,88,-26,89,-25,89,-14,91,-10,94,-7,98,-6,101,-6,109,-8,114,-12]],"e":[[71,-153,49,-124]]},"ü":{"a":120,"b":[[25,-91,25,-29,27,-20,30,-14,33,-12,39,-8,45,-7,54,-7,62,-8,69,-11,73,-14,79,-22,88,-26,88,-91,88,-26,89,-25,89,-14,91,-10,94,-7,98,-6,101,-6,109,-8,114,-12]],"e":[]}};
const DIGD={"0":{"a":80,"b":[[40,-140,33,-138,26,-134,20,-127,15,-117,11,-105,8,-92,6,-77,6,-63,8,-48,11,-35,15,-23,20,-13,26,-6,33,-2,40,0,47,-2,54,-6,60,-13,65,-23,69,-35,72,-48,74,-63,74,-77,72,-92,69,-105,65,-117,60,-127,54,-134,47,-138,40,-140]],"e":[]},"1":{"a":60,"b":[[14,-104,46,-140,46,0]],"e":[]},"2":{"a":84,"b":[[9,-113,12,-120,16,-126,22,-131,28,-135,35,-137,43,-138,50,-137,57,-134,63,-130,69,-125,73,-119,75,-112,76,-104,75,-97,73,-90,8,0,80,0]],"e":[]},"3":{"a":80,"b":[[11,-120,15,-126,19,-131,25,-135,31,-138,38,-139,45,-139,51,-137,57,-134,63,-129,67,-124,70,-117,72,-111,72,-104,71,-97,68,-90,64,-84,59,-80,53,-76,47,-74,40,-73,40,-74,48,-73,55,-71,62,-66,68,-61,72,-54,75,-47,76,-39,75,-31,73,-23,69,-16,64,-10,58,-5,51,-2,43,0,35,0,28,-2,21,-6,15,-11,10,-17,6,-24]],"e":[]},"4":{"a":88,"b":[[58,-140,8,-46,84,-46],[62,-96,62,0]],"e":[]},"5":{"a":80,"b":[[20,-140,16,-82,20,-77,28,-80,36,-82,44,-82,51,-79,59,-76,65,-70,70,-64,74,-56,76,-48,76,-39,75,-31,71,-23,67,-16,61,-10,54,-6,47,-3,39,-2,31,-3,23,-5,16,-9,10,-15,5,-22],[20,-140,72,-140]],"e":[]},"6":{"a":82,"b":[[67,-127,59,-135,51,-139,43,-140,35,-137,27,-132,20,-123,14,-112,10,-98,8,-84,7,-68,8,-53,11,-38,16,-26,22,-15,29,-7,37,-2,45,0,45,0,52,-1,59,-3,65,-7,70,-12,75,-18,77,-25,79,-32,79,-40,77,-47,74,-54,70,-60,65,-65,59,-69,52,-71,45,-72,38,-71,31,-69,25,-65,19,-60,15,-54,12,-47,11,-39]],"e":[]},"7":{"a":80,"b":[[8,-140,76,-140,28,0]],"e":[]},"8":{"a":80,"b":[[70,-106,69,-113,67,-120,64,-126,60,-132,54,-136,48,-139,42,-140,36,-140,30,-138,24,-135,19,-130,15,-124,12,-118,10,-111,10,-104,11,-96,14,-90,17,-84,22,-79,28,-75,34,-73,40,-72,40,-72,47,-71,55,-69,61,-65,67,-60,71,-54,74,-47,76,-40,76,-32,74,-25,71,-18,67,-12,61,-7,55,-3,47,-1,40,0,33,-1,25,-3,19,-7,13,-12,9,-18,6,-25,4,-32,4,-40,6,-47,9,-54,13,-60,19,-65,25,-69,33,-71,40,-72,40,-72,47,-73,53,-75,59,-79,63,-85,67,-91,69,-98,70,-106]],"e":[]},"9":{"a":80,"b":[[74,-104,73,-111,71,-119,68,-125,63,-131,57,-135,51,-138,44,-140,36,-140,29,-138,23,-135,17,-131,12,-125,9,-119,7,-111,6,-104,7,-97,9,-89,12,-83,17,-77,23,-73,29,-70,36,-68,44,-68,51,-70,57,-73,63,-77,68,-83,71,-89,73,-97,74,-104,74,0]],"e":[]}};
const MAYD={"A":{"a":100,"b":[[50,-140,5,0],[50,-140,95,0],[24,-48,76,-48]],"e":[]},"B":{"a":88,"b":[[10,-140,10,0],[10,-140,45,-140,45,-140,52,-139,59,-137,65,-134,70,-129,74,-123,77,-117,79,-110,79,-102,77,-95,74,-89,70,-83,65,-78,59,-75,52,-73,45,-72,14,-72,52,-72,52,-72,59,-71,67,-69,73,-65,79,-60,83,-54,86,-47,88,-40,88,-32,86,-25,83,-18,79,-12,73,-7,67,-3,59,-1,52,0,10,0]],"e":[]},"C":{"a":96,"b":[[94,-113,87,-124,78,-132,68,-138,58,-140,48,-139,38,-135,29,-128,21,-118,15,-106,10,-92,8,-78,8,-62,10,-48,15,-34,21,-22,29,-12,38,-5,48,-1,58,0,68,-2,78,-8,87,-16,94,-27]],"e":[]},"D":{"a":94,"b":[[10,-140,10,0],[10,-140,36,-140,36,-140,46,-138,56,-134,65,-127,73,-117,79,-105,84,-92,86,-77,86,-63,84,-48,79,-35,73,-23,65,-13,56,-6,46,-2,36,0,10,0]],"e":[]},"E":{"a":78,"b":[[10,-140,10,0],[10,-140,70,-140],[10,-70,60,-70],[10,0,70,0]],"e":[]},"F":{"a":76,"b":[[10,-140,10,0],[10,-140,70,-140],[10,-70,60,-70]],"e":[]},"G":{"a":104,"b":[[94,-113,87,-124,79,-132,69,-137,59,-140,49,-139,40,-136,31,-129,23,-120,16,-109,11,-96,9,-82,8,-68,9,-53,13,-39,18,-27,25,-16,33,-8,43,-3,53,0,63,-1,72,-4,81,-11,89,-20,96,-31,101,-44,103,-58,66,-58]],"e":[]},"H":{"a":96,"b":[[10,-140,10,0],[86,-140,86,0],[10,-70,86,-70]],"e":[]},"I":{"a":20,"b":[[10,-140,10,0]],"e":[]},"J":{"a":72,"b":[[62,-140,62,-34,62,-34,61,-28,60,-22,57,-16,53,-12,49,-8,44,-5,39,-4,33,-4,28,-5,23,-8,19,-12,15,-16,12,-22,11,-28,10,-34]],"e":[]},"K":{"a":86,"b":[[10,-140,10,0],[80,-140,12,-70,82,0]],"e":[]},"L":{"a":74,"b":[[10,-140,10,0,70,0]],"e":[]},"M":{"a":112,"b":[[10,-140,10,0],[10,-140,56,-58,102,-140,102,0]],"e":[]},"N":{"a":96,"b":[[10,-140,10,0],[10,-140,86,0,86,-140]],"e":[]},"Ñ":{"a":96,"b":[[10,-140,10,0],[10,-140,86,0,86,-140]],"e":[[24,-166,29,-171,33,-174,38,-174,42,-171,47,-166,52,-161,56,-158,61,-158,65,-161,70,-166]]},"O":{"a":104,"b":[[52,-140,42,-138,33,-134,25,-127,18,-117,12,-105,8,-92,6,-77,6,-63,8,-48,12,-35,18,-23,25,-13,33,-6,42,-2,52,0,62,-2,71,-6,79,-13,86,-23,92,-35,96,-48,98,-63,98,-77,96,-92,92,-105,86,-117,79,-127,71,-134,62,-138,52,-140]],"e":[]},"P":{"a":84,"b":[[10,-140,10,0],[10,-140,44,-140,44,-140,51,-139,58,-137,64,-134,69,-129,73,-123,76,-117,78,-110,78,-102,76,-95,73,-89,69,-83,64,-78,58,-75,51,-73,44,-72,10,-72]],"e":[]},"Q":{"a":104,"b":[[52,-140,42,-138,33,-134,25,-127,18,-117,12,-105,8,-92,6,-77,6,-63,8,-48,12,-35,18,-23,25,-13,33,-6,42,-2,52,0,62,-2,71,-6,79,-13,86,-23,92,-35,96,-48,98,-63,98,-77,96,-92,92,-105,86,-117,79,-127,71,-134,62,-138,52,-140],[60,-34,100,6]],"e":[]},"R":{"a":88,"b":[[10,-140,10,0],[10,-140,44,-140,44,-140,51,-139,58,-137,64,-134,69,-129,73,-123,76,-117,78,-110,78,-102,76,-95,73,-89,69,-83,64,-78,58,-75,51,-73,44,-72,12,-72,84,0]],"e":[]},"S":{"a":84,"b":[[76,-118,73,-124,68,-130,62,-135,56,-138,48,-140,41,-140,34,-138,27,-135,21,-131,16,-126,13,-119,11,-112,10,-105,11,-97,14,-90,18,-84,23,-79,30,-75,37,-73,44,-72,44,-72,52,-71,59,-69,66,-65,71,-60,76,-53,79,-46,80,-39,80,-31,78,-24,74,-17,70,-11,64,-6,57,-2,49,0,42,0,34,-1,27,-4,21,-9,15,-14,11,-21]],"e":[]},"T":{"a":92,"b":[[6,-140,86,-140],[46,-140,46,0]],"e":[]},"U":{"a":92,"b":[[10,-140,10,-42,10,-42,11,-33,13,-25,17,-17,22,-11,28,-6,35,-2,42,0,50,0,57,-2,64,-6,70,-11,75,-17,79,-25,81,-33,82,-42,82,-140]],"e":[]},"V":{"a":96,"b":[[6,-140,48,0,90,-140]],"e":[]},"W":{"a":136,"b":[[6,-140,36,0,68,-118,100,0,130,-140]],"e":[]},"X":{"a":90,"b":[[10,-140,82,0],[82,-140,10,0]],"e":[]},"Y":{"a":92,"b":[[6,-140,46,-70],[86,-140,46,-70,46,0]],"e":[]},"Z":{"a":90,"b":[[10,-140,82,-140,10,0,84,0]],"e":[]},"Á":{"a":100,"b":[[50,-140,5,0],[50,-140,95,0],[24,-48,76,-48]],"e":[[59,-182,43,-160]]},"É":{"a":78,"b":[[10,-140,10,0],[10,-140,70,-140],[10,-70,60,-70],[10,0,70,0]],"e":[[48,-182,32,-160]]},"Í":{"a":20,"b":[[10,-140,10,0]],"e":[[19,-182,3,-160]]},"Ó":{"a":104,"b":[[52,-140,42,-138,33,-134,25,-127,18,-117,12,-105,8,-92,6,-77,6,-63,8,-48,12,-35,18,-23,25,-13,33,-6,42,-2,52,0,62,-2,71,-6,79,-13,86,-23,92,-35,96,-48,98,-63,98,-77,96,-92,92,-105,86,-117,79,-127,71,-134,62,-138,52,-140]],"e":[[61,-182,45,-160]]},"Ú":{"a":92,"b":[[10,-140,10,-42,10,-42,11,-33,13,-25,17,-17,22,-11,28,-6,35,-2,42,0,50,0,57,-2,64,-6,70,-11,75,-17,79,-25,81,-33,82,-42,82,-140]],"e":[[55,-182,39,-160]]},"À":{"a":100,"b":[[50,-140,5,0],[50,-140,95,0],[24,-48,76,-48]],"e":[[41,-182,57,-160]]},"È":{"a":78,"b":[[10,-140,10,0],[10,-140,70,-140],[10,-70,60,-70],[10,0,70,0]],"e":[[30,-182,46,-160]]},"Ò":{"a":104,"b":[[52,-140,42,-138,33,-134,25,-127,18,-117,12,-105,8,-92,6,-77,6,-63,8,-48,12,-35,18,-23,25,-13,33,-6,42,-2,52,0,62,-2,71,-6,79,-13,86,-23,92,-35,96,-48,98,-63,98,-77,96,-92,92,-105,86,-117,79,-127,71,-134,62,-138,52,-140]],"e":[[43,-182,59,-160]]},"Ü":{"a":92,"b":[[10,-140,10,-42,10,-42,11,-33,13,-25,17,-17,22,-11,28,-6,35,-2,42,0,50,0,57,-2,64,-6,70,-11,75,-17,79,-25,81,-33,82,-42,82,-140]],"e":[[32,-166,32,-165],[60,-166,60,-165]]},"Ï":{"a":20,"b":[[10,-140,10,0]],"e":[[-4,-166,-4,-165],[24,-166,24,-165]]}};
/* ---------- escribir con trazos: mayúsculas de palo y letra ligada ----------
   Cada ejercicio es una lista de trazos (en unidades: altura de la x = 100). El dedo o el lápiz tiene que empezar en el
   punto verde y avanzar por el camino en su orden: el progreso solo avanza hacia delante, así que la dirección cuenta. */
const SYLC="mpslntdbr",SYLV="aeiou";
function pathPts(a){const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o}
function bboxOf(ss){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const s of ss)for(const [x,y] of s){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return{x0,x1,y0,y1}}
const pUnit=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;return[dx/n,dy/n]};
/* palabra en ligada: letras seguidas, unidas con una curva de enlace (de la salida de una a la entrada de la siguiente) */
function composeLig(word){
  const out=[],ext=[];let run=null,x=0;
  for(const ch of word){const g=LIGD[ch];if(!g)return null;const body=g.b.map(pathPts),bb=bboxOf(body),ox=(run?Math.max(run[run.length-1][0]+12,x+4):0)-bb.x0;
    const mv=s=>s.map(([a,b])=>[a+ox,b]);
    body.forEach((s0,k)=>{const s=mv(s0);
      if(k===0&&run){const p0=run[run.length-1],p3=s[0],d0=pUnit(run[Math.max(0,run.length-3)],p0);let d3=pUnit(s[0],s[Math.min(2,s.length-1)]);if(d3[1]>.5)d3=[.25,-.97];
        const k2=Math.hypot(p3[0]-p0[0],p3[1]-p0[1])*.45,p1=[p0[0]+d0[0]*k2,p0[1]+d0[1]*k2],p2=[p3[0]-d3[0]*k2,p3[1]-d3[1]*k2];
        for(let i=1;i<=12;i++){const t=i/12,u=1-t;run.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]])}
        run.push(...s.slice(1))}
      else{if(run)out.push(run);run=s.slice()}});
    g.e.forEach(s=>ext.push(mv(pathPts(s))));x=bb.x1+ox}
  if(run)out.push(run);return out.concat(ext)}
/* mayúsculas: letra a letra, con su orden de trazos */
function composeMay(word,D){D=D||MAYD;const out=[];let x=0;for(const ch of word){const g=D[ch];if(!g)return null;for(const s of g.b.concat(g.e))out.push(pathPts(s).map(([a,b])=>[a+x,b]));x+=g.a+24}return out}
const ligOK=w=>[...w].every(c=>LIGD[c]),mayOK=w=>[...w].every(c=>MAYD[c]);
const L_T=["iuetl","caodgq","nmñprs","bvwfhk","jyzx"];
const M_T=["ILTEFH","AVWMNKXYZ","OCGQSJU","DPBRÑ"];
function trWords(L,mn,mx,up){return W.map(w=>txt(w,L)).map(s=>up?s.toUpperCase():s.toLowerCase()).filter(s=>s.length>=mn&&s.length<=mx&&(up?mayOK(s):ligOK(s)))}
Object.assign(GEN,{
lig(l){const L=S.lang,acc={es:"áéíóú",ca:"àèéíòóú",en:""}[L];
  const pool=l<=5?L_T[Math.min(l,5)-1]+(l>1&&Math.random()<.3?L_T[l-2]:"")+(l===5?L_T.join("")+acc:""):L_T.join("")+acc;
  const c=pick([...pool]),mode=l<=4?0:l===5?1:2;
  return{kind:"path",...Q(mode?"q_ligf":"q_lig"),key:"lg"+c+mode,lig:1,strokes:composeLig(c),mode,one:1}},
ligp(l){const L=S.lang;
  if(l===1&&L!=="en"){const s=pick([...SYLC])+pick([...SYLV]);return{kind:"path",...Q("q_ligs"),key:"ls"+s,lig:1,strokes:composeLig(s),mode:0,after:[[s,L]]}}
  const [mn,mx]=[[2,3],[2,4],[4,6],[3,7]][l-1],ws=trWords(L,mn,mx,false),w=pick(ws.length?ws:["mamá"]);
  return{kind:"path",...Q(l===4?"q_ligf":"q_ligw"),key:"lw"+w,lig:1,strokes:composeLig(w),mode:l===4?1:0,after:[[w,L]]}},
may(l){const L=S.lang;
  if(l<=5){const c=pick([...(l<=4?M_T[l-1]+(l>1&&Math.random()<.3?M_T[l-2]:""):M_T.join(""))]);return{kind:"path",...Q(l===5?"q_mayf":"q_may"),key:"my"+c+l,strokes:composeMay(c),mode:l===5?1:0,one:1}}
  const ws=trWords(L,2,5,true),w=pick(ws.length?ws:["SOL"]);
  return{kind:"path",...Q("q_mayw"),key:"mw"+w,strokes:composeMay(w),mode:0,after:[[w.toLowerCase(),L]]}}
});
let TP=null;
function setupPath(it){
  const c0=document.getElementById("tp0"),c1=document.getElementById("tp1");if(!c0||!c1)return;
  const CW=1000,CH=560,ss=it.strokes,bb=bboxOf(ss),lig=!!it.lig;
  const top=Math.min(lig?-195:-200,bb.y0-14),bot=Math.max(lig?95:40,bb.y1+14),wU=bb.x1-bb.x0+90,sc=Math.min(CW/wU,CH/(bot-top),2.4);
  const ox=(CW-(bb.x1-bb.x0)*sc)/2-bb.x0*sc,oy=(CH-(bot-top)*sc)/2-top*sc,X=x=>ox+x*sc,Y=y=>oy+y*sc;
  const tol=30,step=4;
  const cps=ss.map(s=>{const o=[s[0]];for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=1;k<=n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return o});
  TP={it,c1,cps,si:0,pi:0,offs:0,said:false,down:false,ink:[],cur:null,off:false,demo:0,X,Y,sc};
  const x0=c0.getContext("2d");x0.clearRect(0,0,CW,CH);x0.lineCap=x0.lineJoin="round";
  /* pauta escolar */
  const ln=(y,c,w,d)=>{x0.setLineDash(d||[]);x0.strokeStyle=c;x0.lineWidth=w;x0.beginPath();x0.moveTo(0,Y(y));x0.lineTo(CW,Y(y));x0.stroke();x0.setLineDash([])};
  if(lig){x0.fillStyle="#F3F0FF";x0.fillRect(0,Y(-100),CW,Y(0)-Y(-100));ln(-187,"#C9DDF6",2);ln(87,"#C9DDF6",2);ln(-100,"#B7A7F2",2,[10,8]);ln(0,"#8E7CF0",3)}
  else{x0.fillStyle="#F3F0FF";x0.fillRect(0,Y(-140),CW,Y(0)-Y(-140));ln(-140,"#B7A7F2",2);ln(-70,"#D5CBF8",2,[10,8]);ln(0,"#8E7CF0",3)}
  const path=(ctx,s)=>{ctx.beginPath();s.forEach(([a,b],i)=>i?ctx.lineTo(X(a),Y(b)):ctx.moveTo(X(a),Y(b)))};
  const faint=it.mode===2;
  for(const s of ss){x0.globalAlpha=faint?.45:1;x0.strokeStyle="#E4DCFF";x0.lineWidth=44*sc;path(x0,s);x0.stroke();if(s.length<3||Math.hypot(s[s.length-1][0]-s[0][0],s[s.length-1][1]-s[0][1])<6){x0.fillStyle="#E4DCFF";x0.beginPath();x0.arc(X(s[0][0]),Y(s[0][1]),22*sc,0,7);x0.fill()}x0.globalAlpha=1}
  if(!faint)for(const s of ss){x0.strokeStyle="#A792F5";x0.lineWidth=Math.max(2,5*sc);x0.setLineDash([2,Math.max(7,12*sc)]);path(x0,s);x0.stroke();x0.setLineDash([])}
  if(it.mode===0)cps.forEach(cp=>{let acc=0;for(let i=1;i<cp.length-4;i++){acc+=step;if(acc>=62&&i>6){acc=0;const a=cp[i-3],b=cp[Math.min(cp.length-1,i+3)],[dx,dy]=pUnit(a,b),p=cp[i],s2=9*sc;
    x0.fillStyle="#7A5CFA";x0.beginPath();x0.moveTo(X(p[0])+dx*s2*1.2,Y(p[1])+dy*s2*1.2);x0.lineTo(X(p[0])-dx*s2-dy*s2,Y(p[1])-dy*s2+dx*s2);x0.lineTo(X(p[0])-dx*s2+dy*s2,Y(p[1])-dy*s2-dx*s2);x0.fill()}}});
  if(it.mode<2&&it.one)ss.forEach((s,k)=>{if(k===0)return;x0.fillStyle="#9C90C8";x0.font=`700 ${Math.round(22*sc)}px Fredoka,sans-serif`;x0.textAlign="center";x0.fillText(k+1,X(s[0][0])-16*sc,Y(s[0][1])-14*sc)});
  drawTP();
  const pos=e=>{const r=c1.getBoundingClientRect();return[((e.clientX-r.left)*CW/r.width-ox)/sc,((e.clientY-r.top)*CH/r.height-oy)/sc]};
  const near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  let pen=false,pid=null,last=null;
  c1.addEventListener("pointerdown",e=>{if(!TP||G.lock||pid!==null)return;if(e.pointerType==="touch"&&pen)return;e.preventDefault();TP.demo++;
    const p=pos(e),cp=TP.cps[TP.si];if(!cp)return;
    if(near(p,cp[TP.pi])>tol*1.5){note("tr_start");TP.pulse=Date.now();drawTP();return}
    pid=e.pointerId;if(e.pointerType==="pen")pen=true;try{c1.setPointerCapture(pid)}catch(_){ }
    TP.down=true;TP.off=false;TP.cur=[p];TP.ink.push(TP.cur);last=p;note("");
    if(cp.length<=3){TP.pi=cp.length-1;finishStroke()}drawTP()});
  c1.addEventListener("pointermove",e=>{if(e.pointerId!==pid||!TP||!TP.down)return;e.preventDefault();
    for(const ev of (e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){const p=pos(ev),n=Math.max(1,Math.ceil(near(p,last)/6));
      for(let k=1;k<=n;k++){const q=[last[0]+(p[0]-last[0])*k/n,last[1]+(p[1]-last[1])*k/n];advance(q)}last=p;TP.cur.push(p)}
    drawTP()});
  const up=e=>{if(e.pointerId!==pid)return;pid=null;if(e.pointerType==="pen")setTimeout(()=>{pen=false},800);if(!TP)return;TP.down=false;TP.cur=null;drawTP()};
  c1.addEventListener("pointerup",up);c1.addEventListener("pointercancel",up);
  function advance(q){const cp=TP.cps[TP.si];if(!cp||!TP.down)return;
    while(TP.pi+1<cp.length&&near(q,cp[TP.pi+1])<tol)TP.pi++;
    let d=1e9;for(let i=TP.pi;i<Math.min(cp.length,TP.pi+18);i++)d=Math.min(d,near(q,cp[i]));
    if(d>tol*1.9&&!TP.off){TP.off=true;TP.offs++;SND.no();note("tr_path");if(!TP.said){TP.said=true;say([[t("tr_path"),S.lang]])}}
    if(TP.pi>=cp.length-2)finishStroke()}
  function finishStroke(){TP.si++;TP.pi=0;TP.down=false;if(TP.si>=TP.cps.length){G.tries=TP.offs>1?1:0;drawTP();good(c1)}else{SND.tap();drawTP()}}
  function note(k){const n=document.getElementById("note");if(n)n.textContent=k?t(k):""}
  if(it.mode===0&&G.i<G.i0+2)setTimeout(()=>demoPath(),600);
}
function drawTP(){if(!TP)return;const {c1,cps,X,Y,sc}=TP,x=c1.getContext("2d");x.clearRect(0,0,1000,560);x.lineCap=x.lineJoin="round";
  x.strokeStyle="#FF5D8F";x.lineWidth=20*sc;
  cps.forEach((cp,k)=>{const end=k<TP.si?cp.length-1:k===TP.si?TP.pi:-1;if(end<1&&!(k<TP.si))return;x.beginPath();for(let i=0;i<=end;i++)i?x.lineTo(X(cp[i][0]),Y(cp[i][1])):x.moveTo(X(cp[i][0]),Y(cp[i][1]));if(cp.length<=3){x.fillStyle="#FF5D8F";x.arc(X(cp[0][0]),Y(cp[0][1]),12*sc,0,7);x.fill()}else x.stroke()});
  x.lineWidth=Math.max(3,6*sc);for(const s of TP.ink.slice(-3)){x.strokeStyle=s===TP.cur&&TP.off?"rgba(229,72,77,.75)":"rgba(43,35,80,.28)";x.beginPath();s.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.stroke()}
  const cp=cps[TP.si];if(cp){const p=cp[TP.pi],pl=TP.pulse&&Date.now()-TP.pulse<900;x.fillStyle="#2FA46B";x.beginPath();x.arc(X(p[0]),Y(p[1]),(pl?26:19)*sc,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(X(p[0]),Y(p[1]),7*sc,0,7);x.fill();if(pl)setTimeout(drawTP,950)}}
function demoPath(){if(!TP||G.lock)return;const my=++TP.demo,{c1,cps,X,Y,sc}=TP,x=c1.getContext("2d");let si=0,i=0;
  const tick=()=>{if(!TP||TP.demo!==my||view!=="game")return;drawTP();
    for(let k=0;k<=si;k++){const cp=cps[k],end=k<si?cp.length-1:i;x.strokeStyle="rgba(122,92,250,.55)";x.lineWidth=12*sc;x.beginPath();for(let j=0;j<=end;j++)j?x.lineTo(X(cp[j][0]),Y(cp[j][1])):x.moveTo(X(cp[j][0]),Y(cp[j][1]));x.stroke()}
    const p=cps[si][Math.min(i,cps[si].length-1)];x.font=`${Math.round(46*sc)}px sans-serif`;x.textAlign="left";x.fillText("✏️",X(p[0])-6*sc,Y(p[1])-4*sc);
    i+=3;if(i>=cps[si].length){si++;i=0;if(si>=cps.length){setTimeout(()=>{if(TP&&TP.demo===my)drawTP()},500);return}setTimeout(()=>requestAnimationFrame(tick),250);return}requestAnimationFrame(tick)};
  tick()}


/* ---------- lógica: sudoku con dibujos, ¿cuál sobra?, balanzas ---------- */
const SDK_SETS=[["🍎","🍌","🍇","🍓"],["🐶","🐱","🐰","🐻"],["🔴","🔷","⭐","💚"],["🚗","🚲","✈️","🚂"],["🌸","🌻","🍄","🌵"]];
/* grupos para ¿cuál sobra?: [grupo grande, subgrupo, dibujos] */
const ODD=[["ani","granja",["🐄","🐖","🐑","🐓","🐴","🐐"]],["ani","mar",["🐟","🐙","🐬","🦀","🐳","🦈"]],["ani","vuelan",["🦋","🐝","🐦","🦅","🦉","🐞"]],
 ["com","fruta",["🍎","🍌","🍇","🍓","🍐","🍊"]],["com","verdura",["🥕","🥦","🌽","🥒","🍆","🧅"]],["com","dulce",["🍰","🍩","🍪","🍭","🍫","🧁"]],
 ["tra","tierra",["🚗","🚌","🚲","🚂","🛵","🚜"]],["tra","aire",["✈️","🚁","🚀","🎈","🪂","🛸"]],["tra","agua",["🚢","⛵","🚤","🛶","⛴️","🚣"]],
 ["cos","ropa",["👕","👖","👗","🧦","🧥","👟"]],["cos","música",["🎸","🥁","🎺","🎻","🎹","🎷"]],["cos","deporte",["⚽","🏀","🎾","🏐","🏈","🏓"]]];
const BAL_IT=["🍎","🍐","🍊","🍋","🍉","🍇","🥥","🍍"];
function latin(n){const sh=shuffle([...Array(n).keys()]),rs=shuffle([...Array(n).keys()]),cl=shuffle([...Array(n).keys()]);return rs.map(r=>cl.map(c=>sh[(r+c)%n]))}
function balSVG(l,r,tilt){/* tilt: 1 = baja la izquierda (pesa más), -1 = baja la derecha, 0 = igual */
  const a=-tilt*11,rad=a*Math.PI/180,lx=110-80*Math.cos(rad),ly=52-80*Math.sin(rad),rx=110+80*Math.cos(rad),ry=52+80*Math.sin(rad);
  const pan=(x,y,e)=>`<line x1="${x}" y1="${y}" x2="${x-26}" y2="${y+36}" stroke="#8A7FB0" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x+26}" y2="${y+36}" stroke="#8A7FB0" stroke-width="2"/><path d="M${x-32} ${y+36}h64a32 12 0 0 1 -64 0z" fill="#C9BEF5" stroke="#7A5CFA" stroke-width="2"/><text x="${x}" y="${y+31}" font-size="${e.length>2?20:30}" text-anchor="middle">${e}</text>`;
  return `<svg class="bal" viewBox="0 0 220 140"><path d="M110 56L92 128h36z" fill="#B7A7F2"/><rect x="70" y="126" width="80" height="8" rx="4" fill="#7A5CFA"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#2B2350" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="52" r="6" fill="#2B2350"/>${pan(lx,ly,l)}${pan(rx,ry,r)}</svg>`}
Object.assign(GEN,{
sudo(l){const n=l<=2?3:4,set=shuffle(pick(SDK_SETS)).slice(0,n);let g,ar,ac,blank;
  for(let k=0;k<200;k++){g=latin(n);ar=R(0,n-1);ac=R(0,n-1);blank=new Set([ar*n+ac]);const extra=l===1?0:l===2?2:l===3?3:6;
    const cand=shuffle([...Array(n*n).keys()].filter(i=>i!==ar*n+ac));for(const i of cand.slice(0,extra))blank.add(i);
    const known=new Set();for(let i=0;i<n;i++){if(!blank.has(ar*n+i))known.add(g[ar][i]);if(!blank.has(i*n+ac))known.add(g[i][ac])}
    const rowFull=[...Array(n).keys()].every(i=>i===ac||!blank.has(ar*n+i));
    if(known.size===n-1&&(l===1?rowFull:!rowFull)){g.ok=1;break}}
  const cells=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++){const i=r*n+c,rc=(r===ar||c===ac)&&!(r===ar&&c===ac);cells.push(i===ar*n+ac?`<span class="q">?</span>`:`<span class="${rc?"rc":""}">${blank.has(i)?"":set[g[r][c]]}</span>`)}
  const ans=set[g[ar][ac]];return{...Q("q_sudo"),det:!!g.ok,key:"sd"+cells.join("").length+ar+ac+ans,vis:`<div class="sdk n${n}">${cells.join("")}</div>`,opts:shuffle(set).map(e=>({h:e,v:e,c:"pic2"})),ans,hint:1}},
odd(l){let A,B;
  if(l<=2){const tops=shuffle([...new Set(ODD.map(o=>o[0]))]);A=pick(ODD.filter(o=>o[0]===tops[0]));B=pick(ODD.filter(o=>o[0]===tops[1]))}
  else{const top=pick(["ani","com","tra","cos"]),sub=shuffle(ODD.filter(o=>o[0]===top));A=sub[0];B=sub[1]}
  const k=l===1?3:4,same=shuffle(A[2]).slice(0,k),odd=pick(B[2]);
  return{...Q("q_odd"),key:"od"+same.join("")+odd,vis:"",opts:shuffle([...same,odd]).map(e=>({h:e,v:e,c:"pic2"})),ans:odd}},
bal(l){const L=S.lang;
  if(l<=2){const [a,b]=shuffle(BAL_IT).slice(0,2),heavyLeft=Math.random()<.5,more=l===1||Math.random()<.5,hv=heavyLeft?a:b,lt=heavyLeft?b:a;
    return{...Q(more?"q_heavy":"q_light"),key:"bl"+a+b+heavyLeft+more,vis:balSVG(a,b,heavyLeft?1:-1),opts:shuffle([a,b]).map(e=>({h:e,v:e,c:"pic2"})),ans:more?hv:lt}}
  const [x,y,z]=shuffle(BAL_IT).slice(0,3),/* x > y > z */more=l===3||Math.random()<.5;
  const b1=Math.random()<.5?balSVG(x,y,1):balSVG(y,x,-1),b2=Math.random()<.5?balSVG(y,z,1):balSVG(z,y,-1),bs=shuffle([b1,b2]);
  return{...Q(more?"q_heavy3":"q_light3"),key:"bt"+x+y+z+more,vis:`<div class="bals">${bs.join("")}</div>`,opts:shuffle([x,y,z]).map(e=>({h:e,v:e,c:"pic2"})),ans:more?x:z}}
});
/* ---------- eventos ---------- */
app.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=b.dataset.v;ensureAC();
  if(view==="cpage"&&(a==="corner"||a==="home"||a==="paint"))leaveCPage();
  if(a!=="opt"&&a!=="piece")SND.tap();
  if(a==="lang"){keepName();S.lang=v;save();loadClips(v);view==="panel"?renderPanel():renderStart();if(view!=="panel")say([[t("hello"),S.lang]])}
  else if(a==="char"){keepName();S.ch.type=v;save();renderStart();say([[t(v),S.lang]])}
  else if(a==="go"){keepName();S.seen=true;save();renderHome(true)}
  else if(a==="start"){stopSay();renderStart()}
  else if(a==="home"){if(MR)recStop();stopSay();save();renderHome(false)}
  else if(a==="world")renderWorld(v);
  else if(a==="map"){stopSay();renderMap(v)}
  else if(a==="lvl"){const id=b.dataset.id,l=+v;if(isOpen(id,l))startLevel(id,l);else{SND.no();b.classList.remove("bad");void b.offsetWidth;b.classList.add("bad")}}
  else if(a==="shop"||a==="closet"){cMode="shop";cSel=null;cMsg="";renderCloset();say([[t("shop_v"),S.lang]])}
  else if(a==="ward"){cMode="ward";cSel=null;cMsg="";stopSay();renderCloset()}
  else if(a==="ctab"){cTab=v;cSel=null;cMsg="";renderCloset()}
  else if(a==="citem"){const it=ITEM[v];if(!it)return;cSel=v;cMsg="";if(cMode==="ward"){S.wearBy[tabKind(cTab)][it.slot]=v;save();stopSay()}else if(S.coins<it.price)say([[t("need_v"),S.lang]]);else stopSay();renderCloset()}
  else if(a==="toggle"){const it=ITEM[cSel];if(!it)return;const m=S.wearBy[tabKind(cTab)];if(m[it.slot]===it.id)delete m[it.slot];else m[it.slot]=it.id;save();renderCloset()}
  else if(a==="icol"){if(cSel&&S.own.includes(cSel)){S.col[cSel]=+v;save();renderCloset()}}
  else if(a==="ipat"){if(cSel&&S.own.includes(cSel)){S.pat[cSel]=+v;save();renderCloset()}}
  else if(a==="takeall"){S.wearBy={g:{},p:{}};save();renderCloset()}
  else if(a==="ofsave"){S.outfits[+v]={g:Object.assign({},S.wearBy.g),p:Object.assign({},S.wearBy.p)};save();SND.ok();renderCloset()}
  else if(a==="ofwear"){const o=S.outfits[+v];if(o){S.wearBy={g:Object.assign({},o.g||{}),p:Object.assign({},o.p||{})};save();SND.ok();renderCloset()}}
  else if(a==="buy"){const it=ITEM[cSel];if(!it)return;if(S.coins>=it.price&&!S.own.includes(it.id)){S.coins-=it.price;S.own.push(it.id);S.wearBy[tabKind(cTab)][it.slot]=it.id;save();cSel=null;cMsg=t("inward",{n:it.n[S.lang]});renderCloset();SND.win();burst(innerWidth*.3,innerHeight*.4,60);say([[t("bought_v"),S.lang]])}else{SND.no();b.classList.remove("bad");void b.offsetWidth;b.classList.add("bad");say([[t("need_v"),S.lang]])}}
  else if(a==="per"){S.per=+v;for(const k in S.g)if(S.g[k])S.g[k].cur=null;save();renderPanel()}
  else if(a==="rep"){if(G&&G.item){if(!S.voice&&G.item.aud)say(G.item.short,true);else say(G.item.say)}}
  else if(a==="set"){S[b.dataset.k]=v==="1";save();renderPanel();if(b.dataset.k==="snd")SND.ok();if(b.dataset.k==="voice")say([[t("hello"),S.lang]])}
  else if(a==="limit"){S.limit=+v;sessionT0=0;save();renderPanel()}
  else if(a==="exp"){const x=document.getElementById("bk");try{x.value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));x.focus();x.select()}catch(_){}}
  else if(a==="imp"){const x=document.getElementById("bk"),n=document.getElementById("bkn");try{loadState(JSON.parse(decodeURIComponent(escape(atob(x.value.trim())))));renderPanel(t("p_loaded"))}catch(_){if(n)n.textContent=t("p_bad")}}
  else if(a==="expf"){saveFile("club-de-los-peluches-copia-"+today()+".json",{club:"peluches",v:2,state:S})}
  else if(a==="impf"){const inp=document.getElementById("bkfile");if(inp)inp.click()}
  else if(a==="gate"){stopSay();renderGate()}
  else if(a==="gok"){checkGate()}
  else if(a==="daily"){claimDaily()}
  else if(a==="packopen"){openPack(b)}
  else if(a==="rec"){recLang=S.lang;recIdx=0;renderRec()}
  else if(a==="panelback"){if(MR)recStop();renderPanel()}
  else if(a==="reclang"){recLang=v;recIdx=0;renderRec()}
  else if(a==="recjump"){recIdx=+v;renderRec()}
  else if(a==="recprev"){recIdx--;renderRec()}
  else if(a==="recnext"){recIdx++;renderRec()}
  else if(a==="recpend"){const L=recList(recLang),i=L.findIndex((x,k)=>k>recIdx&&!RECMAP.has(recLang+fnv(x))),i2=i<0?L.findIndex(x=>!RECMAP.has(recLang+fnv(x))):i;if(i2>=0)recIdx=i2;renderRec()}
  else if(a==="recgo"){if(inFrame){renderRec(t("rec_frame")+" jce119.github.io/club-peluches");return}if(recBusy)return;recBusy=true;const m=document.getElementById("recmsg");if(m)m.textContent=t("rec_wait");recStart().then(()=>{recBusy=false;renderRec()}).catch(()=>{recBusy=false;MR=null;renderRec(t("rec_mic"))})}
  else if(a==="recstop"){if(recBusy)return;recBusy=true;const L=recList(recLang),k=recLang+fnv(L[recIdx]);recStop().then(ab=>{recBusy=false;if(ab==="quiet")renderRec(t("rec_quiet"));else if(ab){recPut(k,ab);renderRec(t("rec_ok"));playAB(ab)}else renderRec(t("rec_fail"))})}
  else if(a==="recplay"){const L=recList(recLang),k=recLang+fnv(L[recIdx]);if(RECMAP.has(k))playAB(RECMAP.get(k))}
  else if(a==="recdel"){const L=recList(recLang);recDel(recLang+fnv(L[recIdx]));renderRec()}
  else if(a==="dest"){claimDest(b.dataset.id,+v)}
  else if(a==="corner"){stSel=-1;stopSay();renderCorner()}
  else if(a==="scene"){stSel=-1;renderScene(+v)}
  else if(a==="stadd"){const i=+document.getElementById("scene").dataset.i,pl=S.place[i]||(S.place[i]=[]);pl.push({e:v,x:+(30+Math.random()*40).toFixed(1),y:+(30+Math.random()*40).toFixed(1)});stSel=-1;save();SND.tap();renderScene(i)}
  else if(a==="stdel"){const i=+document.getElementById("scene").dataset.i;(S.place[i]||[]).splice(+v,1);stSel=-1;save();renderScene(i)}
  else if(a==="cpage"){leaveCPage();renderCPage(v)}
  else if(a==="paint"){leaveCPage();stopSay();renderPaint();say([[t("paint_v"),S.lang]])}
  else if(a==="pcol"){pickCol(v)}
  else if(a==="ctool"){if(v!=="move"&&v!=="lupa")cprev=v;ctool=v;drawTools()}
  else if(a==="csz"){if(CSZ[ctool]){csz[ctool]=Math.max(0,Math.min(3,+v|0));drawTools()}}
  else if(a==="cclip"){cclip=!cclip;drawTools()}
  else if(a==="czoom"){if(!CP)return;if(CP.z>1){CP.setZoom(1);if(ctool==="move"||ctool==="lupa")ctool=cprev}else ctool=ctool==="lupa"?cprev:"lupa";drawTools()}
  else if(a==="cmore"){moreCol=!moreCol;drawPal()}
  else if(a==="cundo"){if(CP&&CP.undo.length){CP.x.putImageData(CP.undo.pop(),0,0);CP.dirtyFn()}else SND.no()}
  else if(a==="cclear"){if(!CP||!v||!arm("clr"+v,b))return;try{CP.undo.push(CP.x.getImageData(0,0,PW,PH))}catch(e){}CP.x.clearRect(0,0,PW,PH);if(v[0]==="c")delete S.colr[+v.slice(1)];save();CP.dirtyFn();b.innerHTML="<span>🗑️</span>"+t("clear")}
  else if(a==="recexp"){recExport()}
  else if(a==="recimp"){const inp=document.getElementById("recfile");if(inp)inp.click()}
  else if(a==="resetgame"){if(!TIERS[v]||!arm("g"+v,b))return;S.g[gk(v)]={};delete S.dest[gk(v)];save();if(view==="panel")renderPanel(t("gdone"));else renderMap(v)}
  else if(a==="tdemo"){demoPath()}
  else if(a==="clr"){if(TR&&G&&!G.lock){TR.c1.getContext("2d").clearRect(0,0,400,400);TR.warned=false;const n=document.getElementById("note");if(n)n.textContent=""}}
  else if(a==="opt"){if(!G||G.lock||b.classList.contains("bad"))return;const o=G.item.opts[+b.dataset.i];if(o.v===G.item.ans){b.classList.add("good");good(b)}else bad(b)}
  else if(a==="piece"){if(!G||G.lock)return;const it=G.item;if(v===it.pieces[G.pos]){const s=document.querySelectorAll(".slot")[G.pos];s.textContent=cs(v);s.classList.add("f");b.classList.add("gone");G.pos++;SND.tap();if(G.pos===it.pieces.length)good(s)}else bad(b)}
});
function keepName(){const i=document.getElementById("nm");if(i)S.name=i.value.trim().slice(0,14)}
try{document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${STATIC_DEFS}</defs><defs id="gdefs">${GQ.join("")}${GQX.join("")}</defs></svg>`)}catch(e){}
migrate();save();
recInit();pdbInit();loadClips(S.lang);loadClips("en");
try{if("serviceWorker" in navigator&&location.protocol==="https:"&&window.top===window)navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}
if(S.seen)renderHome();else renderStart();
