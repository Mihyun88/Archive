const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const css=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=block"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;position:relative;font-family:Jua;overflow:hidden}
@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}}@keyframes fade{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes bounce{0%{transform:scale(0)}60%{transform:scale(1.25)}100%{transform:scale(1)}}@keyframes wig{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
.k{position:absolute;left:170px;width:740px;top:980px;background:#FFF0F5;border:6px solid #FF8FB1;border-radius:40px;padding:34px 32px;box-shadow:0 14px 40px rgba(0,0,0,.35);text-align:center;animation:pop .45s ease-out both}
.row{background:#fff;border-radius:28px;padding:18px 22px;margin:14px 0;box-shadow:0 5px 0 #FFD1E0;text-align:left;display:flex;align-items:center;gap:16px}
.emo{font-size:72px}.s{font-size:36px;color:#888}.t{font-size:58px;color:#333;line-height:1.15}.t b{color:#FF4F86;font-weight:400}
.sp{position:absolute;font-size:56px}</style>`;
const A=css+`<div class="k">
<div class="row" style="animation:fade .35s .35s both"><span class="emo">📄</span><div><div class="s">법무사비</div><div class="t"><b>−20만 원</b> 깎는 법!</div></div></div>
<div class="row" style="animation:fade .35s .7s both"><span class="emo">🚚</span><div><div class="s">이사 꿀팁</div><div class="t"><b>견적 잘 받는 법!</b></div></div></div>
<span class="sp" style="right:-24px;top:-30px;animation:bounce .4s 1.1s both">✨</span></div>`;
const B=css+`<div class="k" style="padding:44px 32px 40px">
<div style="font-size:120px;animation:bounce .5s .3s both,wig .6s 1s 2">🎁</div>
<div style="font-size:50px;color:#888;margin-top:6px;animation:fade .35s .6s both">아무 댓글이나 남기면</div>
<div style="font-size:82px;color:#FF4F86;margin-top:4px;animation:bounce .45s .9s both">자료 싹 다 드려요!</div>

<span class="sp" style="right:-24px;top:-30px;animation:bounce .4s 1.6s both">✨</span><span class="sp" style="left:-26px;bottom:50px;animation:bounce .4s 1.7s both">💗</span></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of [['07a-자료-내용',A],['07b-자료-댓글',B]]){fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const fd=__dirname+'/_fr';fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
for(let i=0;i<90;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/30);await p.screenshot({path:fd+'/'+String(i).padStart(4,'0')+'.png',omitBackground:true});}
fs.copyFileSync(fd+'/0089.png',n+'.png');
execSync('ffmpeg -y -loglevel error -framerate 30 -i '+fd+'/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 애니/'+n+'.mov');}
fs.rmSync(__dirname+'/_fr',{recursive:true,force:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
