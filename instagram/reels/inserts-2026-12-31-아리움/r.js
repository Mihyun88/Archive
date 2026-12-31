const {chromium}=require('playwright');
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;background:transparent;font-family:Pretendard;position:relative}
.a{position:absolute;left:70px;top:150px;width:640px;background:rgba(20,20,24,.72);backdrop-filter:blur(6px);border-radius:32px;padding:46px 50px;color:#fff}
.tag{display:inline-block;background:#E8507A;font:800 30px Pretendard;padding:8px 20px;border-radius:999px}
.nm{font:900 76px Pretendard;margin-top:18px;letter-spacing:-2px}.sb{font:800 38px Pretendard;color:#ffd1de;margin-top:4px}
.li{font:700 36px Pretendard;margin-top:26px;line-height:1.6}.li b{color:#ffd1de;font-weight:800;margin-right:14px}
.ph{margin-top:30px;border-top:2px solid rgba(255,255,255,.3);padding-top:24px;font:900 54px Pretendard}.of{font:800 28px Pretendard;color:#ffd1de;margin-top:8px;white-space:nowrap}.rg{font:600 24px Pretendard;color:#ddd;margin-top:4px;white-space:nowrap}
.b{position:absolute;left:0;right:0;bottom:60px;margin:0 90px;background:rgba(20,20,24,.75);border-radius:28px;padding:30px 44px;color:#fff;display:flex;align-items:center;gap:40px}
.b .l{flex:1}.b .nm{font-size:60px;margin:0}.b .li{margin-top:8px;font-size:32px;line-height:1.4}.b .ph{border:none;padding:0;margin:0;text-align:right;font-size:52px}`;
const info=`<div class="li"><b>입주</b>2027년 1월 입주 중<br><b>전용</b>약 6평<br><b>주소</b>대현동 37-3</div>`;
const A=`<div class="a"><span class="tag">프리미엄 풀옵션 오피스텔</span><div class="nm">더 아리움 이대</div>${info}<div class="ph">📞 02-364-4080</div><div class="of">신촌자이엘라부동산공인중개사사무소</div><div class="rg">등록번호 11410-2019-00062 · 착한언니복덕방</div></div>`;
const B=`<div class="b"><div class="l"><span class="tag">프리미엄 풀옵션 오피스텔</span><div class="nm">더 아리움 이대</div><div class="li">2027년 1월 입주 중 · 전용 약 6평 · 대현동 37-3</div></div><div class="ph">📞 02-364-4080<div class="of">신촌자이엘라부동산공인중개사사무소</div><div class="rg">등록번호 11410-2019-00062 · 착한언니복덕방</div></div></div>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
for(const [n,h] of [['안A-왼쪽패널',A],['안B-하단바',B]]){await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body>${h}</body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',omitBackground:true});}
await br.close();console.log('ok')})();
