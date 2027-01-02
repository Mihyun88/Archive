const {chromium}=require('playwright');const fs=require('fs');
const h=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=block"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;position:relative;font-family:Jua,Pretendard}
.c{position:absolute;left:190px;width:700px;top:960px;background:#FFF0F5;border:6px solid #FF8FB1;border-radius:40px;padding:60px 36px 36px;box-shadow:0 14px 40px rgba(0,0,0,.35);text-align:center}
.gift{position:absolute;left:50%;top:-58px;transform:translateX(-50%);background:#FF6F9C;color:#fff;font-size:46px;padding:10px 34px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 0 #E0507F}
.row{display:flex;align-items:center;gap:18px;background:#fff;border-radius:28px;padding:18px 24px;margin:16px 0;box-shadow:0 5px 0 #FFD1E0;text-align:left}
.emo{font-size:70px}.t{font-size:54px;color:#333;line-height:1.1}.t b{color:#FF4F86;font-weight:400}
.ok{display:inline-block;margin-top:12px;background:#FFE14D;color:#333;font-size:46px;padding:10px 30px;border-radius:999px;box-shadow:0 5px 0 #E8C400}
.sp{position:absolute;font-size:56px}</style>
<div class="c"><div class="gift">🎁 무료 자료 드려요</div>
<div class="row"><span class="emo">📄</span><span class="t">법무사비<br><b>20만 원 깎는 법</b></span></div>
<div class="row"><span class="emo">🚚</span><span class="t">이사 견적<br><b>잘 받는 꿀팁</b></span></div>
<div class="ok">아무 댓글이나 OK 💬</div>
<span class="sp" style="right:-24px;top:-30px">✨</span><span class="sp" style="left:-26px;bottom:60px">💗</span></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);await p.screenshot({path:'07-자료-귀엽게.png',omitBackground:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
