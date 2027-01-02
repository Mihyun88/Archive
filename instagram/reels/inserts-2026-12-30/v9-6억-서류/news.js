const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const h=`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden}
@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}}@keyframes strike{from{width:0}to{width:100%}}@keyframes bounce{0%{transform:scale(0)}60%{transform:scale(1.3)}100%{transform:scale(1)}}@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}</style>
<div style="position:absolute;left:180px;width:720px;top:940px;border-radius:26px;overflow:hidden;box-shadow:0 16px 44px rgba(0,0,0,.45);background:#fff;animation:pop .45s ease-out both">
<div style="background:#D32F2F;color:#fff;display:flex;align-items:center;gap:14px;padding:14px 24px;font-size:38px;font-weight:900"><span style="background:#fff;color:#D32F2F;border-radius:8px;padding:2px 12px;animation:blink .8s 3">속보</span>2027년부터 바뀜</div>
<div style="padding:26px 26px 44px;text-align:center">
<div style="font-size:42px;font-weight:800;color:#555">40세 미만 · 생애최초</div>
<div style="font-size:46px;font-weight:900;color:#111;margin-top:4px">취득세 감면</div>
<div style="display:flex;justify-content:center;align-items:center;gap:16px;margin-top:14px;white-space:nowrap">
<span style="position:relative;font-size:72px;font-weight:900;color:#aaa">200만<i style="position:absolute;left:0;top:52%;height:10px;background:#D32F2F;border-radius:6px;animation:strike .35s .8s both"></i></span>
<span style="font-size:70px;font-weight:900;animation:fade .3s 1.1s both">→</span>
<span style="font-size:116px;font-weight:900;color:#D32F2F;letter-spacing:-4px;animation:bounce .5s 1.35s both">300만</span></div>
<div style="display:inline-block;margin-top:10px;background:#FFE14D;font-size:40px;font-weight:900;padding:8px 26px;border-radius:999px;animation:bounce .4s 1.9s both">아직 모르는 사람 많음 👀</div>
</div><div style="position:absolute;right:16px;bottom:10px;font-size:22px;font-weight:700;color:#999">2026.12.29 국회 통과</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.waitForTimeout(800);
const fd=__dirname+'/_fr';fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
for(let i=0;i<90;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/30);await p.screenshot({path:fd+'/'+String(i).padStart(4,'0')+'.png',omitBackground:true});}
fs.copyFileSync(fd+'/0089.png','04b-300만-속보.png');
execSync('ffmpeg -y -loglevel error -framerate 30 -i '+fd+'/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 애니/04b-300만-속보.mov');
fs.rmSync(fd,{recursive:true,force:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
