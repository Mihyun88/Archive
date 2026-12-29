const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const PH=n=>'file://'+path.resolve(__dirname,'../photos/'+n+'.jpg');
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;color:#222;position:relative;overflow:hidden}
.bar{position:absolute;left:36px;top:760px;width:250px;height:920px}
.tot{position:absolute;left:0;right:0;top:0;background:#fff;border-radius:22px;text-align:center;padding:12px 6px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.tot .k{font:800 26px Pretendard;color:#777}.tot .v{font:900 36px Pretendard;color:#E8507A;letter-spacing:-1px;white-space:nowrap}
.stack{position:absolute;left:20px;right:20px;bottom:0;top:150px;display:flex;flex-direction:column-reverse;gap:8px}
.blk{border-radius:16px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,.3);border:4px solid #fff;text-align:center}
.blk b{font:900 36px Pretendard;line-height:1.1}.blk i{font:800 22px Pretendard;font-style:normal;opacity:.95}
.new{animation:drop .45s .3s cubic-bezier(.3,1.5,.5,1) both}
.shrink{animation:shr .5s .5s ease-in-out both}
@keyframes drop{from{transform:translateY(-700px);opacity:0}to{transform:none;opacity:1}}
@keyframes shr{from{height:var(h0)}to{height:var(h1)}}
.glow{animation:gl 1s .3s ease-in-out both}@keyframes gl{0%{box-shadow:0 0 0 0 rgba(232,80,122,.0)}50%{box-shadow:0 0 0 18px rgba(232,80,122,.5)}100%{box-shadow:0 0 0 0 rgba(232,80,122,0)}}
.card{position:absolute;left:300px;top:760px;width:760px;height:920px;animation:pop .35s cubic-bezier(.2,1.4,.4,1) both}
@keyframes pop{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:none}}
.photo{position:absolute;left:0;width:760px;border-radius:26px;background-size:cover;background-position:center;box-shadow:0 18px 40px rgba(0,0,0,.4);border:7px solid #fff}
.paper{position:absolute;background:#fbfaf6;border-radius:12px;box-shadow:0 22px 46px rgba(0,0,0,.4);padding:30px 36px}
.paper h1{font:900 42px Pretendard;text-align:center;letter-spacing:3px;border-bottom:3px double #333;padding-bottom:12px;margin-bottom:12px}
.paper table{width:100%;border-collapse:collapse;font:700 36px Pretendard}.paper td{border-bottom:1px solid #d9d4c7;padding:11px 4px}.paper td:last-child{text-align:right;font-weight:900}
.paper tr.tot2 td{border-top:3px solid #333;border-bottom:none;font:900 46px Pretendard;color:#E8507A}
.ex{position:absolute;right:16px;bottom:8px;font:700 22px Pretendard;color:#aaa}
.strike{text-decoration:line-through;color:#aaa}
.stamp{position:absolute;border:8px solid #d6302f;color:#d6302f;font:900 46px Pretendard;padding:4px 18px;border-radius:12px;transform:rotate(-10deg);background:rgba(255,255,255,.7)}
.seal{position:absolute;right:-16px;top:-26px;width:110px;height:110px;border:6px solid #d6302f;border-radius:50%;color:#d6302f;font:900 30px Pretendard;display:flex;align-items:center;justify-content:center;transform:rotate(-14deg)}
.chip{position:absolute;left:50%;transform:translateX(-50%);background:#fff;color:#444;font:800 30px Pretendard;padding:10px 24px;border-radius:999px;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.tag{position:absolute;left:50%;transform:translateX(-50%);background:#E8507A;color:#fff;font:900 52px Pretendard;padding:16px 36px;border-radius:999px;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.35)}`;
const P=(x,y,w,rot,h1,rows,ex='예시',extra='')=>`<div class="paper" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg)"><h1>${h1}</h1><table>${rows.map(r=>`<tr class="${r[2]||''}"><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><div class="ex">${ex}</div>${extra}</div>`;
// blocks: [label, value, color, height]
const B={own:['내 돈','1억 8천','#E8507A',380],tax:['취득세','660만','#F39C4B',120],tax2:['취득세','460만','#F39C4B',105],fee:['복비','264만','#5B8DEF',95],law:['법무사·채권','150만','#3BB273',95]};
const blk=(b,cls='',st='')=>`<div class="blk ${cls}" style="background:${b[2]};height:${b[3]}px;${st}"><b>${b[1]}</b><i>${b[0]}</i></div>`;
const scenes=[
['01-질문',[],'???','',`<div class="photo" style="top:60px;height:560px;background-image:url('${PH('아파트단지')}')"></div><div class="tag" style="top:560px">6억, 현금 얼마? 🤔</div>`],
['02-내돈',[[B.own,'new']],'1억 8,000만','',`<div class="photo" style="top:0;height:420px;background-image:url('${PH('현금다발')}')"></div>`+P(40,320,680,-2,'대출 상담 결과',[['매매가','6억'],['대출 (LTV 70%)','4억 2천'],['내 돈','1억 8천','tot2']])],
['03-취득세',[[B.own],[B.tax,'new']],'1억 8,660만','',P(30,120,700,2,'취득세 납부서',[['취득세 (1%)','600만'],['지방교육세 (0.1%)','60만'],['합계','660만','tot2']])],
['04-감면',[[B.own],[B.tax2,'new']],'1억 8,460만','',P(30,120,700,2,'취득세 납부서',[['산출세액','<span class="strike">660만</span>'],['생애최초 감면','−200만'],['납부할 세액','460만','tot2']],'예시','<div class="stamp" style="right:40px;top:-30px">감면</div>')+`<div class="chip" style="top:640px;font-size:26px">40세 미만 27년 300만까지 예정 · 국회 통과 시</div>`],
['05-추가비용',[[B.own],[B.tax2],[B.fee,'new'],[B.law,'new','animation-delay:.6s']],'약 1억 8,900만','',P(0,0,520,-4,'중개보수 영수증',[['중개보수','240만'],['부가세','24만'],['합계','264만','tot2']])+P(230,400,520,4,'등기완료통지',[['법무사 보수','포함'],['채권·인지','포함'],['합계','약 150만','tot2']],'예시','<div class="seal">등기</div>')+`<div class="chip" style="top:830px;font-size:28px">은행 지정 아니면 보수 네고 → 20만 원 깎았어요</div>`],
['06-결론',[[B.own],[B.tax2],[B.fee],[B.law]],'약 1억 8,900만','glow',P(30,60,700,-1,'내가 준비할 현금',[['내 돈 (집값)','1억 8,000만'],['취득세','460만'],['복비','264만'],['법무사·채권','약 150만'],['합계','약 1억 8,900만','tot2']],'예시 · 이사비 제외')+`<div class="tag" style="top:700px;font-size:40px">월급은 얼마? 2편에서</div>`]];
const OUT=process.env.BARONLY?'막대만/':'';if(OUT)fs.mkdirSync(path.resolve(__dirname,'막대만'),{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const FPS=30,DUR=3;
for(const [n,blocks,tot,totcls,card] of scenes.filter(s=>!process.env.ONLY||s[0]===process.env.ONLY)){const f=path.resolve(__dirname,'_t.html');
 const bar=`<div class="bar"><div class="tot ${totcls}"><div class="k">준비할 현금</div><div class="v">${tot}</div></div><div class="stack">${blocks.map(x=>blk(x[0],x[1]||'',x[2]||'')).join('')}</div></div>`;
 fs.writeFileSync(f,`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body>${bar}${process.env.BARONLY?'':`<div class="card">${card}</div>`}</body></html>`);
 await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 const fd=path.resolve(__dirname,'_frames');fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
 for(let i=0;i<FPS*DUR;i++){await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),i*1000/FPS);await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 4M -auto-alt-ref 0 "${OUT}${n}.webm"`);
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le "${OUT}${n}.mov"`);
 fs.copyFileSync(`${fd}/${String(FPS*DUR-1).padStart(4,'0')}.png`,`${OUT}${n}-마지막장면.png`);}
fs.rmSync(path.resolve(__dirname,'_frames'),{recursive:true,force:true});fs.unlinkSync(path.resolve(__dirname,'_t.html'));await b.close();console.log('ok')})();
