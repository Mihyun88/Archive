const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const B={own:['내 돈','1억 8천','#E8507A'],tax:['취득세','660만','#F39C4B'],tax2:['취득세','460만','#F39C4B'],fee:['복비','264만','#5B8DEF'],law:['법무사·채권','150만','#3BB273']};
const thin={left:24,top:900,w:170,h:780,own:300,sm:84,tk:20,tv:28,bb:28,bi:17};
const big={left:240,top:760,w:600,h:930,own:430,sm:110,tk:34,tv:64,bb:48,bi:28};
const css=s=>`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;overflow:hidden}
.bar{position:absolute;left:${s.left}px;top:${s.top}px;width:${s.w}px;height:${s.h}px}
.tot{position:absolute;left:0;right:0;top:0;background:#fff;border-radius:20px;text-align:center;padding:10px 4px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.tot .k{font:800 ${s.tk}px Pretendard;color:#777}.tot .v{font:900 ${s.tv}px Pretendard;color:#E8507A;white-space:nowrap;letter-spacing:-1px}
.stack{position:absolute;left:10px;right:10px;bottom:0;top:${s.tv*2+40}px;display:flex;flex-direction:column-reverse;gap:6px}
.blk{border-radius:14px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,.3);border:4px solid #fff;text-align:center}
.blk b{font:900 ${s.bb}px Pretendard;line-height:1.1}.blk i{font:800 ${s.bi}px Pretendard;font-style:normal}
.new{animation:drop .45s cubic-bezier(.3,1.5,.5,1) both}@keyframes drop{from{transform:translateY(-700px);opacity:0}to{transform:none;opacity:1}}
.glow{animation:gl 1s 1.6s ease-in-out both}@keyframes gl{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}`;
const blk=(s,b,delay)=>`<div class="blk ${delay!=null?'new':''}" style="background:${b[2]};height:${b[0]==='내 돈'?s.own:s.sm}px;${delay!=null?`animation-delay:${delay}s`:''}"><b>${b[1]}</b><i>${b[0]}</i></div>`;
const scenes=[
['02-내돈',thin,[[B.own,.3]],'1억 8,000만',''],
['03-취득세',thin,[[B.own],[B.tax,.3]],'1억 8,660만',''],
['04-감면',thin,[[B.own],[B.tax2,.3]],'1억 8,460만',''],
['05-추가비용',thin,[[B.own],[B.tax2],[B.fee,.3],[B.law,.6]],'약 1억 8,900만',''],
['06-결론-크게',big,[[B.own,.1],[B.tax2,.5],[B.fee,.8],[B.law,1.1]],'약 1억 8,900만','glow']];
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});const FPS=30,DUR=3;
for(const [n,s,blocks,tot,tc] of scenes){const f=path.resolve(__dirname,'_t.html');
 fs.writeFileSync(f,`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css(s)}</style></head><body><div class="bar"><div class="tot ${tc}"><div class="k">준비할 현금</div><div class="v">${tot}</div></div><div class="stack">${blocks.map(x=>blk(s,x[0],x[1])).join('')}</div></div></body></html>`);
 await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 const fd=path.resolve(__dirname,'_fr');fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
 for(let i=0;i<FPS*DUR;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/FPS);await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 3M -auto-alt-ref 0 "막대v2/${n}.webm"`);
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le "막대v2/${n}.mov"`);
 fs.copyFileSync(`${fd}/${String(FPS*DUR-1).padStart(4,'0')}.png`,`막대v2/${n}-마지막장면.png`);}
fs.rmSync(path.resolve(__dirname,'_fr'),{recursive:true,force:true});fs.unlinkSync(path.resolve(__dirname,'_t.html'));await br.close();console.log('ok')})();
