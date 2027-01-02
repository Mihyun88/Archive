const {chromium}=require('playwright');const fs=require('fs');
const P='file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/';
const css='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;color:#111}'
+'.card{position:absolute;left:28px;right:28px;border-radius:32px;overflow:hidden;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.45)}'
+'.ph{width:100%;display:block;object-fit:cover}'
+'.t{font-weight:900;font-size:104px;letter-spacing:-3px;line-height:1.08;text-align:center}'
+'.k{font-weight:900;font-size:76px;color:#E8507A;text-align:center;margin-top:10px;letter-spacing:-2px}'
+'.s{font-weight:700;font-size:36px;color:#777;text-align:center;margin-top:12px}'
+'.stamp{position:absolute;border:14px solid #E53935;color:#E53935;font-weight:900;font-size:110px;padding:4px 34px;border-radius:26px;transform:rotate(-10deg);background:rgba(255,255,255,.88)}'
+'.ex{position:absolute;right:24px;bottom:16px;font-weight:700;font-size:30px;color:#999}'
+'.tag{position:absolute;left:28px;top:28px;color:#fff;font-size:76px;font-weight:900;padding:14px 36px;border-radius:18px}'
+'.bub{position:absolute;background:#fff;color:#111;font-size:84px;font-weight:900;line-height:1.2;padding:30px 40px;border-radius:46px;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:center}'
+'</style>';
const X=(img,name,key,src)=>'<div class="card" style="top:520px"><img class="ph" src="'+P+img+'" style="height:640px"><div style="padding:30px 30px 40px"><div class="t">'+name+'</div><div class="k">'+key+'</div><div class="s">'+src+'</div></div></div><div class="stamp" style="left:70px;top:560px">❌ 안 사요</div>';
const pitch=(img,tag,c,bub,pos)=>'<div class="card" style="top:470px"><div style="position:relative"><img class="ph" src="'+P+img+'" style="height:1000px"><div class="tag" style="background:'+c+'">'+tag+'</div><div class="bub" style="'+pos+'">'+bub+'</div><div class="ex" style="color:#fff;text-shadow:0 2px 6px #000">재연 · 예시</div></div></div>';
const news='<div class="card" style="top:440px"><div style="background:#c8102e;color:#fff;font-weight:900;font-size:56px;padding:22px 36px;display:flex;justify-content:space-between"><span>뉴스 | 실버타운</span><span style="font-size:46px">2026.01 보도</span></div><div style="position:relative"><img class="ph" src="'+P+'실버타운.jpg" style="height:520px"><div style="position:absolute;left:24px;bottom:22px;background:#111;color:#fff;font-size:68px;font-weight:900;padding:12px 28px;border-radius:14px">병원 자리 = 비어 있음</div></div><div style="padding:30px 36px 44px"><div style="font-size:84px;font-weight:900;line-height:1.15;letter-spacing:-3px">입주 10개월째<br><span style="color:#c8102e">병원 없는</span> 실버타운</div><div style="margin-top:22px;font-size:58px;font-weight:800;line-height:1.35">환불 <span style="color:#c8102e">225억</span> 밀림</div><div style="margin-top:16px;font-size:32px;color:#888;font-weight:700">부산 기장군 사례 · 부산일보 2026.1.14 보도</div></div></div>';
const doc='<div class="card" style="top:440px;background:#fbfaf5"><div style="padding:44px 40px 60px;position:relative;height:1000px"><div style="text-align:center;font-size:76px;font-weight:900;letter-spacing:10px">건축물대장</div><table style="width:100%;border-collapse:collapse;font-size:52px;margin-top:34px"><tr><td style="border:3px solid #555;padding:22px;width:36%;background:#eee;font-weight:800">주용도</td><td style="border:3px solid #555;padding:22px;font-weight:900;font-size:60px"><span style="background:linear-gradient(transparent 55%,#ffe14d 55%)">근린생활시설</span></td></tr><tr><td style="border:3px solid #555;padding:22px;background:#eee;font-weight:800">실제 사용</td><td style="border:3px solid #555;padding:22px;font-weight:800">주거 (빌라)</td></tr></table><div class="stamp" style="right:40px;top:470px;font-size:96px;transform:rotate(-9deg)">전세대출 불가</div><div class="stamp" style="left:40px;top:700px;font-size:96px;transform:rotate(6deg)">보증보험 불가</div><div class="ex">예시</div></div></div>';
const sum='<div class="card" style="top:430px;background:#fbfaf6;padding:50px 50px 60px"><div style="font-size:80px;font-weight:900;text-align:center;letter-spacing:-2px;border-bottom:4px double #333;padding-bottom:20px">가족이면<br>뜯어말릴 5가지</div>'+['실버타운 분양','지식산업센터','생활형 숙박시설','재개발 신축빌라','근생 빌라'].map(x=>'<div style="font-size:72px;font-weight:900;padding:22px 0;border-bottom:2px solid #ddd">❌ '+x+'</div>').join('')+'<div class="ex">현직 중개사 기준</div></div>';
const items={
'01-실버타운-a-홍보할땐':pitch('분양영업-어르신.jpg','홍보할 땐','#1f7a4d','"병원<br>다 들어와요~"','right:30px;bottom:60px'),
'01-실버타운-b-계약할땐':pitch('분양영업-남.jpg','계약서 쓸 땐','#333','"노후 걱정<br>끝이에요~"','right:30px;top:170px'),
'01-실버타운-c-뉴스':news,
'01-실버타운-d-안사요':X('실버타운.jpg','실버타운 분양','60세 이상만 살 수 있어요','노인복지주택'),
'02-지식산업센터-안사요':X('지산.jpg','지식산업센터','지금은 공실투성이','수도권 경매 2,749건 (2025.1~11 · 지지옥션)'),
'03-생숙-안사요':X('생숙.jpg','생활형 숙박시설','용도변경 어려움','건축물대장 용도 = 숙박시설'),
'04-재개발빌라-안사요':X('신축빌라.jpg','재개발 신축빌라','구역 빠지면 끝','권리산정기준일 확인'),
'05-근생빌라-a-도장':doc,
'05-근생빌라-b-안사요':X('근생빌라.jpg','근생 빌라','전세대출·보증보험 ✕','건축물대장 용도 = 근린생활시설'),
'06-정리':sum};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(items)){fs.writeFileSync(__dirname+'/'+n+'.html',css+h);await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForTimeout(1800);await p.screenshot({path:n+'.png',omitBackground:true});fs.unlinkSync(__dirname+'/'+n+'.html');}
await b.close()})();
