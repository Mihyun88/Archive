const {chromium}=require('playwright');const fs=require('fs');
const base=`<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;color:#222;position:relative}
.wrap{position:absolute;left:0;right:0;top:880px;height:800px;display:flex;align-items:center;justify-content:center;gap:30px}
.paper{background:#fbfaf6;border-radius:10px;box-shadow:0 22px 50px rgba(0,0,0,.35),0 2px 0 #e7e3d8 inset;padding:38px 44px;position:relative;font-family:"Nanum Myeongjo",serif}
.paper h1{font:800 40px Pretendard;text-align:center;letter-spacing:6px;border-bottom:3px double #333;padding-bottom:14px;margin-bottom:18px}
.paper .meta{font:600 24px Pretendard;color:#777;margin-bottom:14px}
.paper table{width:100%;border-collapse:collapse;font:600 32px Pretendard}
.paper td{border-bottom:1px solid #d9d4c7;padding:12px 6px}.paper td:last-child{text-align:right;font-weight:800}
.paper tr.tot td{border-top:3px solid #333;border-bottom:none;font:900 40px Pretendard;color:#E8507A}
.seal{position:absolute;right:-20px;top:-30px;width:120px;height:120px;border:6px solid #d6302f;border-radius:50%;color:#d6302f;font:900 30px Pretendard;display:flex;align-items:center;justify-content:center;transform:rotate(-14deg);opacity:.85}
.stampbox{position:absolute;border:7px solid #d6302f;color:#d6302f;font:900 44px Pretendard;padding:6px 20px;border-radius:12px;transform:rotate(-10deg);background:rgba(255,255,255,.6)}
.ex{position:absolute;left:24px;bottom:16px;font:700 22px Pretendard;color:#aaa}
.tag{position:absolute;left:50%;transform:translateX(-50%);bottom:40px;background:#E8507A;color:#fff;font:900 54px Pretendard;padding:16px 40px;border-radius:999px;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.note{position:absolute;left:50%;transform:translateX(-50%);bottom:-10px;background:#fff;color:#555;font:800 28px Pretendard;padding:10px 24px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.strike{text-decoration:line-through;color:#aaa}
.calc{width:420px;background:#2b2d33;border-radius:36px;padding:34px;box-shadow:0 22px 50px rgba(0,0,0,.4)}
.calc .scr{background:#c9dcc0;border-radius:14px;font:800 30px Pretendard;color:#333;text-align:right;padding:16px 20px 8px}.calc .scr b{display:block;font:900 64px Pretendard}
.calc .keys{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:24px}.calc .keys i{height:66px;border-radius:16px;background:#4a4d55;display:block}.calc .keys i.o{background:#E8507A}
.house{width:560px;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.35)}
.house .ph{height:300px;background:linear-gradient(#bfe0ff,#e8f4ff);position:relative}
.house .ph div{position:absolute;bottom:0;background:#e9e4dc;border:4px solid #cfc7bb}
.house .info{padding:24px 30px;font:700 28px Pretendard;color:#666}.house .info b{display:block;font:900 60px Pretendard;color:#222}
</style>`;
const P=(w,rot,inner)=>`<div class="paper" style="width:${w}px;transform:rotate(${rot}deg)">${inner}</div>`;
const T=rows=>`<table>${rows.map(r=>`<tr class="${r[2]||''}"><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
const cards={
'6억-1편':{
'01-질문':`<div class="house" style="transform:rotate(-3deg)"><div class="ph"><div style="left:60px;width:120px;height:230px"></div><div style="left:200px;width:150px;height:270px"></div><div style="left:370px;width:120px;height:200px"></div></div><div class="info">아파트 매매 · 84㎡<b>6억</b></div></div><div class="tag" style="font-size:60px">현금 얼마 필요할까? 🤔</div>`,
'02-내돈':P(700,-2,`<h1>대출 상담 결과</h1><div class="meta">주택담보대출 · 생애최초</div>`+T([['매매가','6억'],['대출 한도 (LTV 70%)','4억 2천'],['내 돈','1억 8천','tot']])+`<div class="ex">예시</div>`),
'03-취득세':P(700,2,`<h1>취득세 납부서</h1><div class="meta">과세표준 6억 · 1주택</div>`+T([['취득세 (1%)','600만'],['지방교육세 (0.1%)','60만'],['합계','660만','tot']])+`<div class="ex">예시</div>`),
'04-감면':P(700,2,`<h1>취득세 납부서</h1><div class="meta">과세표준 6억 · 생애최초</div>`+T([['산출세액','<span class="strike">660만</span>'],['생애최초 감면','−200만'],['납부할 세액','460만','tot']])+`<div class="ex">예시</div>`)+`<div class="stampbox" style="right:150px;top:110px">감면</div><div class="note">40세 미만 27년 300만까지 예정 · 국회 통과 시</div>`,
'05-추가비용':P(430,-5,`<h1 style="font-size:32px;letter-spacing:2px">중개보수 영수증</h1>`+T([['중개보수','240만'],['부가세','24만'],['합계','264만','tot']])+`<div class="ex">예시</div>`)+P(470,4,`<h1 style="font-size:30px;letter-spacing:1px">등기필정보 및<br>등기완료통지</h1>`+T([['법무사 보수 등','포함'],['채권 할인·인지','포함'],['합계','약 150만','tot']])+`<div class="seal">등기</div>`)+`<div class="note">은행 지정 아니면 보수 네고 → 20만 원 깎았어요</div>`,
'06-결론':P(720,-1,`<h1>내가 준비할 현금</h1>`+T([['내 돈 (집값)','1억 8,000만'],['취득세','460만'],['복비','264만'],['법무사·채권','약 150만'],['합계','약 1억 8,900만','tot']])+`<div class="ex">예시 · 이사비 제외</div>`)+`<div class="tag" style="bottom:-6px;font-size:40px">월급은 얼마? 2편에서</div>`
},
'6억-2편-월급':{
'01-질문':P(640,-3,`<h1>급여 명세서</h1>`+T([['기본급','???'],['실수령액','???','tot']])+`<div class="ex">예시</div>`)+`<div class="tag">월급은 얼마? 🤔</div>`,
'02-원리금':P(720,-2,`<h1>대출 상환 계획표</h1><div class="meta">원리금균등 · 30년</div>`+T([['대출금','4억 2천'],['금리','5%'],['기간','30년'],['월 상환액','226만','tot']])+`<div class="ex">예시</div>`),
'03-DSR':`<div class="calc" style="transform:rotate(-4deg)"><div class="scr">226만 × 12 ÷ 40%<b>6,780만</b></div><div class="keys">${'<i></i>'.repeat(11)}<i class="o"></i></div></div>`+`<div class="note" style="bottom:20px">은행은 연봉의 40%까지만 갚게 해 줘요 · 스트레스 DSR이면 더 필요</div><div class="tag" style="bottom:-80px">부부 연봉 약 6,800만</div>`,
'04-결론':P(700,2,`<h1>우리 집 한 달 가계부</h1>`+T([['대출 원리금','226만'],['생활비','524만'],['필요한 실수령','750만','tot']])+`<div class="ex">부부 합산 · 예시</div>`)
}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [dir,cs] of Object.entries(cards)){fs.mkdirSync(dir,{recursive:true});
 for(const [n,inner] of Object.entries(cs)){await p.setContent(`<!doctype html><html><head><meta charset="utf-8">${base}</head><body><div class="wrap">${inner}</div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${dir}/${n}.png`,omitBackground:true});}}
await b.close();console.log('ok')})();
