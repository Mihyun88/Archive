const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const h=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=block"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;position:relative;font-family:Jua;overflow:hidden}
@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}}@keyframes fade{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes bounce{0%{transform:scale(0)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
.k{position:absolute;left:170px;width:740px;top:940px;background:#FFF0F5;border:6px solid #FF8FB1;border-radius:40px;padding:62px 32px 34px;box-shadow:0 14px 40px rgba(0,0,0,.35);text-align:center;animation:pop .45s ease-out both}
.gift{position:absolute;left:50%;top:-58px;margin-left:-220px;width:440px;background:#FF6F9C;color:#fff;font-size:46px;padding:10px 0;border-radius:999px;box-shadow:0 6px 0 #E0507F;animation:bounce .45s .35s both}
.row{background:#fff;border-radius:28px;padding:18px 22px;margin:16px 0;box-shadow:0 5px 0 #FFD1E0;text-align:left;display:flex;align-items:center;gap:16px}
.emo{font-size:72px}.s{font-size:36px;color:#888}.t{font-size:58px;color:#333;line-height:1.15}.t b{color:#FF4F86;font-weight:400}
.ok{display:inline-block;margin-top:12px;background:#FFE14D;color:#333;font-size:46px;padding:10px 30px;border-radius:999px;box-shadow:0 5px 0 #E8C400;animation:bounce .45s 1.4s both}</style>
<div class="k"><div class="gift">🎁 무료 자료 드려요</div>
<div class="row" style="animation:fade .35s .7s both"><span class="emo">📄</span><div><div class="s">이 말 한마디면</div><div class="t">법무사비 <b>−20만 원!</b></div></div></div>
<div class="row" style="animation:fade .35s 1.0s both"><span class="emo">🚚</span><div><div class="s">이사 꿀팁</div><div class="t"><b>견적 잘 받는 법!</b></div></div></div>
<div class="ok">아무 댓글이나 OK 💬</div>
<span style="position:absolute;right:-24px;top:-30px;font-size:56px;animation:bounce .4s 1.7s both">✨</span><span style="position:absolute;left:-26px;bottom:60px;font-size:56px;animation:bounce .4s 1.8s both">💗</span></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1000);
const fd=__dirname+'/_fr';fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
for(let i=0;i<90;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/30);await p.screenshot({path:fd+'/'+String(i).padStart(4,'0')+'.png',omitBackground:true});}
fs.copyFileSync(fd+'/0089.png','07-자료-v2.png');
execSync('ffmpeg -y -loglevel error -framerate 30 -i '+fd+'/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 애니/07-자료-v2.mov');
fs.rmSync(fd,{recursive:true,force:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
