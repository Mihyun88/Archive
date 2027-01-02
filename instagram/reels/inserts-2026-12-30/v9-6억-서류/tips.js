const {chromium}=require('playwright');const fs=require('fs');
const css=`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden}.ex{position:absolute;right:16px;bottom:10px;font-size:22px;font-weight:700;color:#999}</style>`;
const kakao=css+`<div style="position:absolute;left:200px;width:680px;top:960px;border-radius:32px;overflow:hidden;box-shadow:0 16px 44px rgba(0,0,0,.45);background:#B2C7DA">
<div style="background:#A9BDCE;padding:18px 24px;font-size:34px;font-weight:800;color:#222;display:flex;align-items:center;gap:12px"><span style="font-size:30px">‹</span>○○ 법무사사무소</div>
<div style="padding:22px 22px 44px;display:flex;flex-direction:column;gap:16px">
<div style="align-self:flex-end;background:#FEE500;border-radius:22px 6px 22px 22px;padding:16px 22px;font-size:36px;font-weight:700;max-width:520px;line-height:1.35">은행 지정 아니라서<br>견적 3곳 비교 중이에요.<br>보수 조정 될까요?</div>
<div style="display:flex;gap:12px;align-items:flex-start"><div style="width:64px;height:64px;border-radius:22px;background:#8fa6bb;font-size:36px;display:flex;align-items:center;justify-content:center">📄</div>
<div style="background:#fff;border-radius:6px 22px 22px 22px;padding:16px 22px;font-size:36px;font-weight:700;line-height:1.35">네, 보수에서<br><span style="color:#E8507A;font-size:52px;font-weight:900">20만 원</span> 빼 드릴게요 😊</div></div>
</div><div class="ex">예시</div></div>
<div style="position:absolute;left:330px;top:872px;width:420px;text-align:center;background:#E8507A;color:#fff;font-size:44px;font-weight:900;padding:10px 0;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.3);transform:rotate(-3deg)">법무사비 −20만</div>`;
const td='padding:14px 8px;border-bottom:2px solid #eee;text-align:center';
const move=css+`<div style="position:absolute;left:150px;width:780px;top:950px;border-radius:28px;overflow:hidden;box-shadow:0 16px 44px rgba(0,0,0,.45);background:#fffdf7;padding:26px 24px 44px">
<div style="text-align:center;font-size:44px;font-weight:900;margin-bottom:14px">🚚 이사 견적 비교</div>
<table style="width:100%;border-collapse:collapse;font-size:34px;font-weight:800;color:#333">
<tr style="color:#888;font-size:30px"><td style="${td}"></td><td style="${td}">A</td><td style="${td}">B</td><td style="${td};background:#FFF0F5;color:#E8507A">C</td></tr>
<tr><td style="${td};color:#888;font-size:30px">견적</td><td style="${td}">사진</td><td style="${td}">방문</td><td style="${td};background:#FFF0F5">방문</td></tr>
<tr><td style="${td};color:#888;font-size:30px">사다리차</td><td style="${td}">별도</td><td style="${td}">별도</td><td style="${td};background:#FFF0F5">포함</td></tr>
<tr><td style="${td};color:#888;font-size:30px">에어컨</td><td style="${td}">별도</td><td style="${td}">포함</td><td style="${td};background:#FFF0F5">포함</td></tr>
<tr style="font-size:44px;font-weight:900"><td style="${td};color:#888;font-size:30px">금액</td><td style="${td}">150만<div style="font-size:24px;color:#E53935">+당일 추가금</div></td><td style="${td}">210만</td><td style="${td};background:#FFF0F5;color:#E8507A">190만 ✓</td></tr>
</table><div class="ex">예시</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of [['08-법무사-카톡',kakao],['09-이사견적-비교',move]]){fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html',{waitUntil:'networkidle'});await p.waitForTimeout(800);await p.screenshot({path:n+'.png',omitBackground:true});}
fs.unlinkSync(__dirname+'/t.html');await b.close()})();
