const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const P='file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/';
const base='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;color:#111;overflow:hidden}'
+'@keyframes pop{0%{transform:scale(.6) rotate(-2deg);opacity:0}60%{transform:scale(1.05) rotate(-2deg);opacity:1}100%{transform:scale(1) rotate(-2deg)}}@keyframes strike{from{width:0}to{width:100%}}@keyframes stamp{0%{transform:scale(3) rotate(-12deg);opacity:0}70%{transform:scale(.9) rotate(-12deg);opacity:1}100%{transform:scale(1) rotate(-12deg)}}@keyframes fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'
+'.paper{position:absolute;left:220px;width:660px;top:990px;background:#fffdf7;border-radius:8px;box-shadow:0 18px 44px rgba(0,0,0,.45);padding:28px 34px 40px;transform:rotate(-2deg)}'
+'.hd{text-align:center;font-size:40px;font-weight:900;letter-spacing:8px;border-bottom:4px double #333;padding-bottom:12px;margin-bottom:18px}'
+'.r{display:flex;justify-content:space-between;align-items:baseline;font-size:44px;font-weight:800;color:#555;padding:6px 0}.r b{color:#111}'
+'.tot{display:flex;justify-content:space-between;align-items:baseline;border-top:3px solid #333;margin-top:10px;padding-top:14px}.tot span{font-size:44px;font-weight:900}.tot b{font-size:92px;font-weight:900;letter-spacing:-3px}'
+'.ex{position:absolute;right:14px;bottom:8px;font-size:22px;font-weight:700;color:#aaa}'
+'.stamp{position:absolute;border:8px solid #E53935;color:#E53935;font-weight:900;border-radius:14px;padding:4px 18px;background:rgba(255,255,255,.75);transform:rotate(-12deg)}</style>';
const paper=(hd,inner,extra='',anim='')=>base+'<div class="paper" style="'+anim+'"><div class="hd">'+hd+'</div>'+inner+'<div class="ex">예시</div>'+extra+'</div>';
const S={
'01-질문':base+'<div class="paper" style="padding:0;overflow:hidden"><img src="'+P+'아파트단지.jpg" style="width:100%;height:330px;object-fit:cover;display:block"><div style="padding:22px;text-align:center"><div style="font-size:96px;font-weight:900;letter-spacing:-3px">6억 아파트</div><div style="display:inline-block;background:#E8507A;color:#fff;font-size:50px;font-weight:900;padding:8px 30px;border-radius:999px;margin-top:10px">현금 얼마? 🤔</div></div></div>',
'02a-대출':paper('대출 상담 결과','<div class="r"><span>매매가</span><b>6억</b></div><div class="tot"><span>대출 (70%)</span><b style="color:#5B8DEF">4억 2천</b></div>'),
'02-내돈':paper('대출 상담 결과','<div class="r"><span>매매가</span><b>6억</b></div><div class="r"><span>대출 (70%)</span><b>− 4억 2천</b></div><div class="tot"><span>내 돈</span><b style="color:#E8507A">1억 8천</b></div>'),
'03-취득세':paper('취득세 납부서','<div class="r"><span>취득세</span><b>600만</b></div><div class="r"><span>지방교육세</span><b>60만</b></div><div class="tot"><span>합계</span><b>660만</b></div>'),
'04-감면':paper('취득세 납부서','<div class="r"><span>취득세 합계</span><b style="text-decoration:line-through;color:#aaa">660만</b></div><div class="tot"><span>낼 세금</span><b style="color:#1f7a4d">360만</b></div>','<div class="stamp" style="left:210px;bottom:-38px;font-size:40px">생애최초 −300만</div><div style="font-size:28px;color:#888;font-weight:700;margin-top:8px">40세 미만</div>'),
'05-추가비용':paper('영수증','<div class="r" style="font-size:60px"><span>복비</span><b>264만</b></div><div class="r" style="font-size:60px"><span>법무사·채권</span><b>약 150만</b></div>'),
'06-결론':paper('내가 준비할 현금','<div class="r"><span>내 돈</span><b>1억 8천</b></div><div class="r"><span>취득세</span><b>360만</b></div><div class="r"><span>복비</span><b>264만</b></div><div class="r"><span>법무사·채권</span><b>약 150만</b></div><div class="tot"><span>합계</span><b style="color:#E8507A;font-size:80px">약 1억 8,800만</b></div>')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(S)){fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.waitForTimeout(800);await p.screenshot({path:n+'.png',omitBackground:true});}
// 04 애니
const A=paper('취득세 납부서','<div class="r"><span>취득세 합계</span><b style="position:relative;color:#888">660만<i style="position:absolute;left:0;top:55%;height:8px;background:#E53935;border-radius:5px;animation:strike .35s .8s both"></i></b></div><div class="tot" style="animation:fade .35s 1.2s both"><span>낼 세금</span><b style="color:#1f7a4d">360만</b></div>','<div class="stamp" style="left:210px;bottom:-38px;font-size:40px;animation:stamp .4s 1.6s both">생애최초 −300만</div><div style="font-size:28px;color:#888;font-weight:700;margin-top:8px;animation:fade .3s 2s both">40세 미만</div>','animation:pop .45s ease-out both');
fs.writeFileSync(__dirname+'/t.html',A);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.waitForTimeout(800);
const fd=__dirname+'/_fr';fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
for(let i=0;i<90;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/30);await p.screenshot({path:fd+'/'+String(i).padStart(4,'0')+'.png',omitBackground:true});}
execSync('ffmpeg -y -loglevel error -framerate 30 -i '+fd+'/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 3M -auto-alt-ref 0 애니/04-감면.webm');
execSync('ffmpeg -y -loglevel error -framerate 30 -i '+fd+'/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 애니/04-감면.mov');
fs.rmSync(fd,{recursive:true,force:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
