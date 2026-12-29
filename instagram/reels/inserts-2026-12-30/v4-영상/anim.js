const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const PH=n=>'file://'+path.resolve(__dirname,'../photos/'+n+'.jpg');
const items=[['01-실버타운','실버타운','실버타운 분양','60세 이상한테만 팔 수 있어요','노인복지주택 · KBS 추적60분 2025.7.25'],
['02-지식산업센터','지산','지식산업센터','한때 대출 80% → 지금은 공실','수도권 경매 2,749건 (2025.1~11 · 지지옥션)'],
['03-생숙','생숙','생활형 숙박시설','용도변경 어렵고 · 마이너스 피','건축물대장 용도 = 숙박시설'],
['04-재개발빌라','신축빌라','재개발 된다는 신축 빌라','구역 빠지면 피 준 빌라만 남아요','권리산정기준일 확인'],
['05-근생빌라','근생빌라','근생 빌라','전세대출·보증보험 ✕','건축물대장 용도 = 근린생활시설']];
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden}
.zone{position:absolute;left:0;right:0;top:700px;height:990px}
.photo{position:absolute;left:70px;top:0;width:940px;height:620px;border-radius:30px;background-size:cover;background-position:center;box-shadow:0 22px 50px rgba(0,0,0,.4);border:8px solid #fff;animation:pop .35s cubic-bezier(.2,1.4,.4,1) both}
.label{position:absolute;left:70px;right:70px;top:580px;background:#fff;border-radius:30px;padding:28px 36px;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.35);animation:up .35s .15s ease-out both}
.t{font:900 76px Pretendard;letter-spacing:-2px;line-height:1.15;color:#222}.f{font:900 52px Pretendard;color:#E8507A;margin-top:8px}.s{font:700 32px Pretendard;color:#888;margin-top:10px}
.stamp{position:absolute;left:300px;top:180px;border:16px solid #E53935;color:#E53935;font:900 120px Pretendard;padding:10px 40px;border-radius:30px;background:rgba(255,255,255,.88);transform:rotate(-10deg);animation:slam .22s .75s cubic-bezier(.6,0,.9,1.3) both}
.zone.shake{animation:shake .25s .95s both}
@keyframes pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
@keyframes up{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes slam{from{opacity:0;transform:rotate(-18deg) scale(3)}to{opacity:1;transform:rotate(-10deg) scale(1)}}
@keyframes shake{0%,100%{transform:none}20%{transform:translate(-14px,6px)}40%{transform:translate(12px,-8px)}60%{transform:translate(-8px,4px)}80%{transform:translate(6px,-2px)}}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const FPS=30,DUR=2.5;
for(const [n,ph,name,fact,src] of items){const f=path.resolve(__dirname,'_t.html');
 fs.writeFileSync(f,`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body><div class="zone shake"><div class="photo" style="background-image:url('${PH(ph)}')"></div><div class="label"><div class="t">${name}</div><div class="f">${fact}</div><div class="s">${src}</div></div><div class="stamp">❌ 안 사요</div></div></body></html>`);
 await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 const fd=path.resolve(__dirname,'_frames');fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
 for(let i=0;i<FPS*DUR;i++){const t=i*1000/FPS;await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),t);
  await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 4M -auto-alt-ref 0 "${n}.webm"`);
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le "${n}.mov"`);
 fs.copyFileSync(`${fd}/0074.png`,`${n}-마지막장면.png`);}
fs.rmSync(path.resolve(__dirname,'_frames'),{recursive:true,force:true});fs.unlinkSync(path.resolve(__dirname,'_t.html'));await b.close();console.log('ok')})();
