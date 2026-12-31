const {chromium}=require('playwright');
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative}
.t{position:absolute;left:120px;right:150px;top:1120px;text-align:center}
.t p{display:inline;background:rgba(0,0,0,.55);color:#fff;font:700 50px Pretendard;line-height:1.55;padding:6px 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;word-break:keep-all}
.t .en{display:block;margin-top:18px}.t .en span{background:rgba(0,0,0,.55);color:#eee;font:600 34px Pretendard;line-height:1.5;padding:4px 12px;-webkit-box-decoration-break:clone}
.ding{position:absolute;left:50%;top:300px;transform:translateX(-50%);background:#fff;color:#333;font:800 52px Pretendard;padding:18px 40px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.3)}`;
const T=(ko,en)=>`<div class="t"><p>${ko}</p><div class="en"><span>${en}</span></div></div>`;
const cards={
'01-등기부':T('Pov. 실례지만 승객분들 중에<br>혹시 등기부등본 볼 줄 아시는 분 계십니까?','May I ask if any of our passengers<br>can read a property register?'),
'02-보증금':T('…혹시 보증금 안 돌려주는<br>집주인 상대해 보신 분 계십니까?','…has anyone dealt with a landlord<br>who won\'t return the deposit?'),
'00-띵동':'<div class="ding">🔔 띵동~ 기내 방송</div>',
'03-합본':T('Pov. 실례지만 승객분들 중에 혹시<br>보증금 안 돌려주는 집주인<br>상대해 보신 분 계십니까?','Has any passenger dealt with<br>a landlord who won\'t return the deposit?')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(cards)){await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body>${h}</body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',omitBackground:true});}
await b.close();console.log('ok')})();
