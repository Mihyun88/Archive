const {chromium}=require('playwright');
const css=`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>
body{margin:0;width:1080px;height:1920px;background:transparent;font-family:Pretendard}
.card{position:absolute;left:70px;right:70px;top:600px;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.ex{position:absolute;right:22px;bottom:16px;font-size:24px;color:#aaa;font-weight:600}
</style>`;
const news=`<div class="card">
<div style="background:#c8102e;color:#fff;font-weight:800;font-size:34px;padding:18px 34px;display:flex;justify-content:space-between"><span>뉴스 ｜ 실버타운</span><span style="font-weight:600;font-size:28px;opacity:.9">2026.01 보도</span></div>
<div style="position:relative"><img src="file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/실버타운.jpg" style="width:100%;height:430px;object-fit:cover;display:block">
<div style="position:absolute;left:24px;bottom:20px;background:#111;color:#fff;font-size:30px;font-weight:800;padding:8px 18px;border-radius:8px">병원 자리 = 아직 빈 공간</div></div>
<div style="padding:30px 38px 56px">
<div style="font-size:58px;font-weight:900;line-height:1.22;color:#111;letter-spacing:-2px">"병원 들어온다"더니…<br>입주 10개월째 <span style="color:#c8102e">병원 없는</span> 실버타운</div>
<div style="margin-top:24px;font-size:34px;line-height:1.55;color:#333;font-weight:600;letter-spacing:-1px">
• 2025년 3월 입주 시작, 약속한 병원 <b style="color:#c8102e">미입점</b><br>
• 입주 포기 50세대 · 환불 약 <b>225억 원</b> 지연<br>
• 환불 못 받은 기간 <b>최대 6개월</b></div>
<div style="margin-top:22px;font-size:24px;color:#999">부산 기장군 사례 · 부산일보 2026.1.14 보도 재구성</div></div></div>`;
const doc=`<div class="card" style="top:560px;padding:0">
<div style="position:relative;background:#fbfaf5;padding:40px 44px 70px;font-family:'Pretendard'">
<div style="text-align:center;font-size:46px;font-weight:900;letter-spacing:6px;color:#222">건 축 물 대 장</div>
<div style="text-align:center;font-size:26px;color:#777;margin:6px 0 24px">(일반건축물 · 갑)</div>
<table style="width:100%;border-collapse:collapse;font-size:32px;color:#222">
<tr><td style="border:2px solid #555;padding:16px;width:34%;background:#eee;font-weight:700">대지위치</td><td style="border:2px solid #555;padding:16px">서울특별시 ○○구 ○○동</td></tr>
<tr><td style="border:2px solid #555;padding:16px;background:#eee;font-weight:700">구조</td><td style="border:2px solid #555;padding:16px">철근콘크리트구조</td></tr>
<tr><td style="border:2px solid #555;padding:16px;background:#eee;font-weight:700">주용도</td><td style="border:2px solid #555;padding:16px;font-weight:900;font-size:38px"><span style="background:linear-gradient(transparent 55%,#ffe14d 55%)">제2종 근린생활시설</span></td></tr>
<tr><td style="border:2px solid #555;padding:16px;background:#eee;font-weight:700">실제 사용</td><td style="border:2px solid #555;padding:16px">주거(빌라)</td></tr>
</table>
<div style="position:absolute;right:50px;top:560px;transform:rotate(-10deg);border:10px solid #d7192b;color:#d7192b;border-radius:18px;padding:12px 30px;font-size:78px;font-weight:900;letter-spacing:4px;opacity:.9;background:rgba(255,255,255,.15)">전세대출 불가</div>
<div style="position:absolute;left:60px;top:720px;transform:rotate(6deg);border:10px solid #d7192b;color:#d7192b;border-radius:18px;padding:10px 26px;font-size:62px;font-weight:900;letter-spacing:3px;opacity:.85">보증보험 불가</div>
<div style="height:340px"></div><div class="ex">예시</div></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of [['01-실버타운-뉴스',news],['05-근생빌라-도장',doc]]){require('fs').writeFileSync(__dirname+'/'+n+'.html',css+h);await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForTimeout(2500);await p.screenshot({path:n+'.png',omitBackground:true});}
await b.close()})();
