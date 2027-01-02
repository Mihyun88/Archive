const {chromium}=require('playwright');const fs=require('fs');
const h='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative}</style>'
+'<div style="position:absolute;left:28px;right:28px;top:470px;height:1100px;border-radius:32px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45)">'
+'<img src="file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/보증보험증서.jpg" style="width:100%;height:100%;object-fit:cover;display:block">'
+'<div style="position:absolute;inset:0;background:rgba(0,0,0,.45)"></div>'
+'<div style="position:absolute;left:28px;top:28px;background:#1f7a4d;color:#fff;font-size:56px;font-weight:900;padding:8px 28px;border-radius:14px">특약 3</div>'
+'<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff">'
+'<div style="font-size:110px;font-weight:900;line-height:1.15;letter-spacing:-3px;text-shadow:0 6px 20px rgba(0,0,0,.6)">보증보험<br>가입 불가</div>'
+'<div style="margin-top:40px;background:#E8507A;font-size:76px;font-weight:900;padding:14px 44px;border-radius:999px">계약 무효</div></div>'
+'<div style="position:absolute;right:24px;bottom:16px;font-size:30px;font-weight:700;color:#ddd">예시</div></div>';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});fs.writeFileSync(__dirname+'/t.html',h);await p.goto('file://'+__dirname+'/t.html');await p.waitForTimeout(1800);await p.screenshot({path:'03-특약3-보증보험.png',omitBackground:true});fs.unlinkSync(__dirname+'/t.html');await b.close()})();
