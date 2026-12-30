const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const PH=n=>'file://'+path.resolve(__dirname,'../photos/'+n+'.jpg');
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;color:#222;position:relative}
.zone{position:absolute;left:0;right:0;top:700px;height:990px}
.photo{position:absolute;left:70px;width:940px;height:600px;border-radius:30px;background-size:cover;background-position:center;box-shadow:0 22px 50px rgba(0,0,0,.4);border:8px solid #fff}
.paper{position:absolute;background:#fbfaf6;border-radius:12px;box-shadow:0 24px 50px rgba(0,0,0,.4);padding:36px 44px}
.paper h1{font:900 46px Pretendard;text-align:center;letter-spacing:4px;border-bottom:3px double #333;padding-bottom:14px;margin-bottom:14px}
.paper table{width:100%;border-collapse:collapse;font:700 40px Pretendard}.paper td{border-bottom:1px solid #d9d4c7;padding:12px 4px}.paper td:last-child{text-align:right;font-weight:900}
.paper tr.tot td{border-top:3px solid #333;border-bottom:none;font:900 50px Pretendard;color:#E8507A}
.ex{position:absolute;right:20px;bottom:10px;font:700 24px Pretendard;color:#aaa}
.bubble{position:absolute;background:#FEE500;color:#111;font:900 58px Pretendard;padding:30px 42px;border-radius:40px;border-bottom-left-radius:10px;line-height:1.3;box-shadow:0 16px 40px rgba(0,0,0,.35);word-break:keep-all;text-align:center}
.label{position:absolute;left:70px;right:70px;background:#fff;border-radius:30px;padding:28px 36px;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.label .t{font:900 76px Pretendard;letter-spacing:-2px;line-height:1.15}.label .f{font:900 52px Pretendard;color:#E8507A;margin-top:8px}.label .s{font:700 32px Pretendard;color:#888;margin-top:10px}
.stamp{position:absolute;border:12px solid #E53935;color:#E53935;font:900 84px Pretendard;padding:6px 30px;border-radius:24px;transform:rotate(-10deg);background:rgba(255,255,255,.85)}
.tag{position:absolute;left:50%;transform:translateX(-50%);background:#E8507A;color:#fff;font:900 60px Pretendard;padding:18px 44px;border-radius:999px;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.35)}
.chip{position:absolute;left:50%;transform:translateX(-50%);background:#fff;color:#444;font:800 34px Pretendard;padding:12px 28px;border-radius:999px;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.phone{position:absolute;left:250px;width:580px;height:900px;background:#111;border-radius:70px;padding:22px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.phone .sc{width:100%;height:100%;background:#b2c7d9;border-radius:52px;padding:120px 30px 30px;position:relative}
.phone .who{position:absolute;top:50px;left:0;right:0;text-align:center;font:800 32px Pretendard;color:#333}
.me{float:right;clear:both;background:#FEE500;font:800 40px Pretendard;padding:20px 26px;border-radius:26px;margin:10px 0;max-width:470px;line-height:1.35}
.you{float:left;clear:both;background:#fff;font:800 36px Pretendard;padding:18px 24px;border-radius:26px;margin:10px 0;max-width:430px}`;
const P=(x,y,w,rot,h1,rows,ex='예시')=>`<div class="paper" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg)"><h1>${h1}</h1><table>${rows.map(r=>`<tr class="${r[2]||''}"><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="ex">${ex}</div></div>`;
const photo=(n,top=0,h=600)=>`<div class="photo" style="top:${top}px;height:${h}px;background-image:url('${PH(n)}')"></div>`;
const X=(n,name,fact,src)=>photo(n,0,620)+`<div class="stamp" style="left:110px;top:40px">❌ 안 사요</div><div class="label" style="top:580px"><div class="t">${name}</div><div class="f">${fact}</div><div class="s">${src}</div></div>`;
const cards={
'가족이면뜯어말릴5가지':{
'01-실버타운':X('실버타운','실버타운 분양','60세 이상한테만 팔 수 있어요','노인복지주택 · KBS 추적60분 2025.7.25'),
'02-지식산업센터':X('지산','지식산업센터','한때 대출 80% → 지금은 공실','수도권 경매 2,749건 (2025.1~11 · 지지옥션)'),
'03-생숙':X('생숙','생활형 숙박시설','용도변경 어렵고 · 마이너스 피','건축물대장 용도 = 숙박시설'),
'04-재개발빌라':X('신축빌라','재개발 된다는 신축 빌라','구역 빠지면 피 준 빌라만 남아요','권리산정기준일 확인'),
'05-근생빌라':X('근생빌라','근생 빌라','전세대출·보증보험 ✕','건축물대장 용도 = 근린생활시설'),
'06-정리':P(110,60,860,-1,'가족이면 뜯어말릴 5가지',[['❌ 실버타운 분양',''],['❌ 지식산업센터',''],['❌ 생활형 숙박시설',''],['❌ 재개발 된다는 신축 빌라',''],['❌ 근생 빌라','']],'현직 중개사 기준')
},
'급매-고수하수':{
'01-이사날짜':photo('부동산창문')+`<div class="bubble" style="left:90px;right:90px;top:520px">“집주인분 이사 날짜<br>정해졌어요?”</div><div class="chip" style="top:830px">날짜가 급하면 가격은 따라와요</div>`,
'02-매물묶기':photo('폰매물',0,640)+`<div class="label" style="top:600px"><div class="t">같은 집 5곳 등록</div><div class="f">→ 진짜 급한 집</div><div class="s">여러 부동산에 올라온 집 = 집주인이 급함 (예시)</div></div>`,
'03-조건문자':`<div class="phone" style="top:0"><div class="sc"><div class="who">부동산 사장님</div><div class="me">25평, 6억 5천,<br>대출 상담 끝났어요!<br>급매 나오면 먼저 연락 주세요 🙏</div><div class="you">네~ 바로 연락드릴게요 😊</div></div></div><div class="chip" style="top:920px">급매는 네이버 뜨기 전에 나가요 · 예시</div>`,
'04-오늘계약금':photo('계약서현금')+`<div class="bubble" style="left:80px;right:80px;top:520px">“6억 2천이면<br>오늘 바로 계약금 넣을게요”</div><div class="chip" style="top:840px">보내기 전 문자로 매매가·잔금일·특약 먼저 · 예시</div>`,
'05-잔금5월':photo('달력5월')+`<div class="tag" style="top:560px;font-size:72px">잔금 5월 안에</div><div class="chip" style="top:700px">6월 1일 기준 주인이 재산세를 내요</div>`
},

'잔금-고수하수':{
'00-초보1-등기부':P(90,40,900,-1,'등기사항전부증명서 (을구)',[['순위 1 · 근저당권설정',''],['채권최고액','금 240,000,000원','tot'],['근저당권자','○○은행']],'예시')+`<div class="tag" style="top:600px;font-size:54px">매도인 대출 남은 집</div><div class="chip" style="top:740px">채권최고액 2억 4천 = 실제 대출 약 2억 (예시)</div>`,
'01-고수1-상환말소':photo('은행상환',0,520)+P(60,360,480,-4,'대출금 상환영수증',[['상환 원금','2억'],['상환일','잔금일'],['상환','완료 ✔','tot']])+P(520,420,480,4,'근저당 말소 접수증',[['접수','제○○호'],['목적','근저당 말소'],['접수','완료 ✔','tot']])+`<div class="chip" style="top:880px">안 갚으면 그 빚, 내 집에 그대로 남아요</div>`,
'02-고수2-카드할부':photo('카드고지서',0,520)+P(150,380,780,-2,'취득세 납부서',[['취득세 등','약 550만'],['납부','카드 5개월'],['이사비','통장에 그대로','tot']],'5억 집 예시')+`<div class="chip" style="top:880px">미리 말하기 · 무이자 되는 카드인지 확인</div>`,
'03-고수3-등기권리증':photo('서류파일',0,520)+P(150,380,780,2,'등기필정보 및 등기완료통지',[['보관','매매계약서와 같은 파일'],['재발급','안 됨 ✕','tot']],'예시')+`<div class="chip" style="top:850px">분실 시 확인 비용 최대 12만 원~</div>`
},
'6억-1편':{
'01-질문':photo('아파트단지')+`<div class="tag" style="top:540px">6억짜리 집, 현금 얼마? 🤔</div>`,
'02-내돈':photo('현금다발',0,520)+P(150,380,780,-2,'대출 상담 결과',[['매매가','6억'],['대출 (LTV 70%)','4억 2천'],['내 돈','1억 8천','tot']])
},
'6억-2편-월급':{
'04-결론':photo('부부가계부',0,520)+P(150,380,780,2,'우리 집 한 달 가계부',[['대출 원리금','226만'],['생활비','524만'],['필요한 실수령','750만','tot']],'부부 합산 · 예시')
}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [dir,cs] of Object.entries(cards)){fs.mkdirSync(dir,{recursive:true});
 for(const [n,inner] of Object.entries(cs)){const f=path.resolve(__dirname,'_tmp.html');fs.writeFileSync(f,`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body><div class="zone">${inner}</div></body></html>`);
  await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${dir}/${n}.png`,omitBackground:true});}}
fs.unlinkSync(path.resolve(__dirname,'_tmp.html'));await b.close();console.log('ok')})();
