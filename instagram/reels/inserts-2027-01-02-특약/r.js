const {chromium}=require('playwright');const fs=require('fs');
const P='file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/';
const css='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;color:#111}'
+'.card{position:absolute;left:28px;right:28px;top:470px;border-radius:32px;overflow:hidden;background:#fbfaf5;box-shadow:0 20px 60px rgba(0,0,0,.45)}'
+'.ph{width:100%;height:330px;object-fit:cover;display:block;filter:brightness(.9)}'
+'.num{position:absolute;left:28px;top:26px;background:#1f7a4d;color:#fff;font-size:64px;font-weight:900;padding:10px 30px;border-radius:16px}'
+'.doc{padding:34px 40px 60px;position:relative}'
+'.h{font-size:44px;font-weight:900;letter-spacing:8px;text-align:center;border-bottom:4px double #333;padding-bottom:14px;margin-bottom:26px}'
+'.lab{font-size:40px;font-weight:800;color:#666;margin-bottom:10px}'
+'.cl{font-size:66px;font-weight:900;line-height:1.3;letter-spacing:-2px}'
+'.hl{background:linear-gradient(transparent 52%,#ffe14d 52%)}'
+'.ex{position:absolute;right:24px;bottom:16px;font-size:30px;font-weight:700;color:#999}'
+'</style>';
const card=(n,img,lab,cl)=>'<div class="card"><div style="position:relative"><img class="ph" src="'+P+img+'"><div class="num">특약 '+n+'</div></div><div class="doc"><div class="h">임대차계약서 · 특약사항</div><div class="lab">'+lab+'</div><div class="cl"><span class="hl">'+cl+'</span></div><div class="ex">예시</div></div></div>';
const money='<div class="card" style="background:#fff"><img class="ph" src="'+P+'현금다발.jpg" style="height:520px"><div style="padding:40px 30px 60px;text-align:center"><div style="font-size:60px;font-weight:900;color:#444">계약금</div><div style="font-size:150px;font-weight:900;letter-spacing:-5px;line-height:1.1;margin-top:10px">2천 <span style="color:#E8507A">→ 4천</span></div><div style="display:inline-block;margin-top:24px;background:#E8507A;color:#fff;font-size:64px;font-weight:900;padding:12px 40px;border-radius:999px">두 배로 돌려받음</div></div></div>';
const items={
'01-특약1-권리변동':card(1,'계약서현금.jpg','잔금 전 몰래 대출 막기','잔금일 익일까지<br>권리변동 없기로 한다'),
'01b-계약금-2천4천':money,
'02-특약2-근저당말소':card(2,'은행상환.jpg','대출 있는 집이라면','잔금일 근저당 말소,<br>안 되면 계약 해지<br>· 전액 반환'),
'03-특약3-보증보험':card(3,'서류파일.jpg','보증보험 된다고 했다면','임대인 사유로 보증보험<br>가입 불가 시<br>계약금 즉시 반환 · 계약 무효')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(items)){fs.writeFileSync(__dirname+'/'+n+'.html',css+h);await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForTimeout(1800);await p.screenshot({path:n+'.png',omitBackground:true});fs.unlinkSync(__dirname+'/'+n+'.html');}
await b.close()})();
