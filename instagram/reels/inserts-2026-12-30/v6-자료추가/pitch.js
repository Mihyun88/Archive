const {chromium}=require('playwright');const fs=require('fs');
const css='<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"><style>body{margin:0;width:1080px;height:1920px;background:transparent;font-family:Pretendard}</style>';
const card=(img,tag,tagc,bubble,sub,pos)=>css+`<div style="position:absolute;left:40px;right:40px;top:470px;border-radius:28px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4);background:#fff">
<div style="position:relative"><img src="file:///home/user/Archive/instagram/reels/inserts-2026-12-30/photos/${img}" style="width:100%;height:860px;object-fit:cover;display:block">
<div style="position:absolute;left:28px;top:28px;background:${tagc};color:#fff;font-size:56px;font-weight:900;padding:12px 30px;border-radius:14px">${tag}</div>
<div style="position:absolute;${pos};max-width:600px;background:#fff;color:#111;font-size:60px;font-weight:900;line-height:1.25;padding:26px 34px;border-radius:40px;box-shadow:0 8px 24px rgba(0,0,0,.3)">${bubble}</div>
<div style="position:absolute;right:26px;bottom:18px;color:#fff;font-size:30px;font-weight:700;opacity:.85;text-shadow:0 2px 6px #000">재연 · 예시</div></div>
<div style="padding:26px 36px 32px;font-size:46px;font-weight:800;color:#222;text-align:center">${sub}</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const items=[['00-실버타운-홍보할땐','분양영업-어르신.jpg','홍보할 땐','#1f7a4d','"양·한방 병원<br>다 들어와요~"','병원 · 의료 서비스가 핵심 홍보','right:30px;bottom:90px'],
['00b-분양영업-미소','분양영업-남.jpg','계약서 쓸 땐','#333','"노후 걱정<br>이제 끝이에요~"','말로 한 약속, 계약서에 있는지 꼭 확인','right:30px;top:150px']];
for(const [n,img,t,c,bb,s,pos] of items){fs.writeFileSync(__dirname+'/'+n+'.html',card(img,t,c,bb,s,pos));await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForTimeout(2500);await p.screenshot({path:n+'.png',omitBackground:true});}
await b.close()})();
