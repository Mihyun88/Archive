const {chromium}=require('playwright');
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;color:#222;position:relative}
.card{position:absolute;left:90px;right:90px;bottom:330px;background:#fff;border-radius:40px;box-shadow:0 20px 50px rgba(0,0,0,.35);padding:44px 50px}
.hd{font:800 40px Pretendard;color:#777;text-align:center;margin-bottom:22px}
.row{display:flex;align-items:center;gap:22px;padding:18px 24px;border-radius:24px;margin:10px 0;font:900 56px Pretendard}
.row .ic{font-size:60px}.row .nm{flex:1}.row .t{color:#E8507A;white-space:nowrap}.row.dim{opacity:.35}.row.on{background:#FDECF1}
.chips{display:flex;justify-content:center;gap:18px;flex-wrap:wrap}.chip{background:#FDECF1;color:#E8507A;font:900 58px Pretendard;padding:20px 34px;border-radius:999px}
.big{font:900 84px Pretendard;text-align:center;line-height:1.2}.pk{color:#E8507A}.sub{font:800 40px Pretendard;color:#777;text-align:center;margin-top:16px}
.people{display:flex;justify-content:center;gap:40px;font:900 54px Pretendard;text-align:center}.people div span{display:block;font-size:110px}`;
const R=(ic,nm,t,cls='')=>`<div class="row ${cls}"><span class="ic">${ic}</span><span class="nm">${nm}</span><span class="t">${t}</span></div>`;
const rows=(on)=>[['🎓','이화여대','도보 5분'],['🏥','세브란스','도보 10분'],['🎓','연세대','도보 13분']].map((r,i)=>R(...r,i<on?(i==on-1?'on':''):'dim')).join('');
const cards={
'01-이대도보5분':`<div class="hd">🚶 걸어서</div>${rows(1)}`,
'02-세브란스도보10분':`<div class="hd">🚶 걸어서</div>${rows(2)}`,
'03-연대도보13분':`<div class="hd">🚶 걸어서</div>${rows(3)}`,
'04-연대이대세브란스':`<div class="chips"><div class="chip">🎓 연대</div><div class="chip">🎓 이대</div><div class="chip">🏥 세브란스</div></div>`,
'05-모두도보가능':`<div class="big">세 곳 <span class="pk">모두 도보</span> 🚶</div><div class="sub">이대 5분 · 세브란스 10분 · 연대 13분</div>`,
'06-학생과직장인':`<div class="people"><div><span>👩‍🎓</span>학생</div><div style="align-self:center;font-size:70px">+</div><div><span>🧑‍⚕️</span>세브란스 직장인</div></div>`,
'07-많이찾는위치':`<div class="big">📍 <span class="pk">찾는 사람 많은</span><br>위치예요</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(cards)){await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body><div class="card">${h}</div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',omitBackground:true});}
await b.close();console.log('ok')})();
