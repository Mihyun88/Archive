const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const S='/tmp/claude-0/-home-user/85dc4d50-7164-518f-8e7f-5e232a70a7a7/scratchpad';
const html=`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden;color:#fff}
.gt{position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(rgba(20,16,26,1),rgba(20,16,26,1) 66%,rgba(20,16,26,0))}
.gb{position:absolute;left:0;right:0;bottom:0;height:720px;background:linear-gradient(rgba(20,16,26,0),rgba(20,16,26,1) 32%,rgba(20,16,26,1))}
#cnt{position:absolute;left:60px;right:60px;top:120px;display:flex;gap:24px}
.box{flex:1;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);border-radius:30px;padding:24px 20px;text-align:center}
.box .k{font:800 34px Pretendard;color:#ffd1de}.box .v{font:900 72px Pretendard;letter-spacing:-2px;font-variant-numeric:tabular-nums;white-space:nowrap}
#yr{position:absolute;left:0;right:0;top:330px;text-align:center;font:800 36px Pretendard;color:#fff;opacity:.85}
#sub{position:absolute;left:40px;right:40px;bottom:300px;text-align:center;font:900 88px Pretendard;line-height:1.28;letter-spacing:-2px;word-break:keep-all;color:#fff;-webkit-text-stroke:10px #000;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.6)}
#chip{position:absolute;right:60px;top:430px;background:#E8507A;font:900 38px Pretendard;padding:10px 26px;border-radius:999px}
#intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column}
#intro .y{font:900 300px Pretendard;letter-spacing:-10px;background:linear-gradient(#fff,#ffb3c8);-webkit-background-clip:text;color:transparent}
#intro .s{font:800 56px Pretendard;color:#ffd1de;margin-top:-10px}
#end{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center}
#end .a{font:900 120px Pretendard;letter-spacing:-4px}#end .a b{color:#E8507A}#end .b{font:800 48px Pretendard;margin-top:24px;color:#ffd1de}#end .c{font:700 40px Pretendard;margin-top:40px;opacity:.85}
.sp{position:absolute;border-radius:50%}
</style></head><body><div id="fx"></div><div class="gt" id="gt"></div><div class="gb" id="gb"></div>
<div id="intro"><div class="y">2026</div><div class="s">착한언니복덕방의 한 해</div></div>
<div id="cnt"><div class="box"><div class="k">팔로워 ♥</div><div class="v" id="f">0</div></div><div class="box"><div class="k">조회수</div><div class="v" id="v">0</div></div></div>
<div id="yr">최근 90일 조회수 · 인스타 인사이트</div><div id="chip"></div><div id="sub"></div>
<div id="end"><div class="a">2027년에도<br><b>함께해요</b> ✨</div><div class="b">새해 복 많이 받으세요</div><div class="c">착한언니복덕방 · @goodsister4080</div></div>
<script>
const F=25518,V=2568784;const ease=t=>1-Math.pow(1-t,3);
const subs=[[1.2,4.4,'어려운 부동산 정보<br><span style="color:#FFE14D">쉽게 알려드려 보자!</span><br>하고 다시 시작한 인스타'],[4.4,7.6,'어느새 팔로워<br><span style="color:#FFE14D">2.5만 명</span> 🥹'],[7.6,10.8,'너무 감사한<br>한 해였습니다 🙏'],[10.8,13.2,'2027년에도<br><span style="color:#FFE14D">더 좋은 정보</span>로<br>함께할게요']];
const chips=[[1.2,'🔥 조회 151만'],[3.6,'조회 35만'],[6.0,'조회 29만'],[8.4,'조회 26만'],[10.8,'조회 19만']];
const fx=document.getElementById('fx');const P=[];const cols=['#E8507A','#ffd1de','#FFD166','#fff','#9ad1ff'];
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
for(let b=0;b<6;b++){const cx=150+rnd()*780,cy=300+rnd()*900,t0=(b%3)*0.35+(b<3?0:13.2);for(let i=0;i<26;i++){const a=i/26*Math.PI*2,sp=260+rnd()*200;const d=document.createElement('div');d.className='sp';const s=10+rnd()*10;d.style.width=d.style.height=s+'px';d.style.background=cols[i%5];fx.appendChild(d);P.push({d,cx,cy,a,sp,t0});}}
window.render=function(t){
 const inI=t<1.2, inE=t>=13.2;
 document.getElementById('intro').style.opacity=inI?Math.min(1,t/.3)*(t>1.0?(1.2-t)/.2:1):0;
 document.getElementById('intro').style.transform='scale('+(0.8+0.2*ease(Math.min(1,t/.5)))+')';
 const e=document.getElementById('end');const ke=t-13.2;e.style.opacity=inE?Math.min(1,ke/.3):0;e.style.transform='scale('+(inE?0.85+0.15*ease(Math.min(1,ke/.4)):1)+')';
 ['cnt','yr','gt','gb'].forEach(id=>document.getElementById(id).style.opacity=(inI||inE)?0:1);
 const p=Math.max(0,Math.min(1,(t-1.2)/11.4));const q=ease(p);
 document.getElementById('f').textContent=Math.round(F*q).toLocaleString();document.getElementById('v').textContent=Math.round(V*q).toLocaleString();
 const s=subs.find(x=>t>=x[0]&&t<x[1]);const sub=document.getElementById('sub');sub.innerHTML=s?s[2]:'';sub.style.opacity=s?Math.min(1,(t-s[0])/.2):0;
 const c=chips.filter(x=>t>=x[0]).pop();const ch=document.getElementById('chip');ch.textContent=c&&!inE?c[1]:'';ch.style.opacity=c&&!inE?1:0;
 P.forEach(o=>{const k=t-o.t0;if(k<0||k>1.1){o.d.style.opacity=0;return}const r=o.sp*ease(Math.min(1,k/0.9));o.d.style.left=(o.cx+Math.cos(o.a)*r)+'px';o.d.style.top=(o.cy+Math.sin(o.a)*r+k*k*120)+'px';o.d.style.opacity=1-k/1.1;});
};
</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const f=path.resolve(__dirname,'_t.html');fs.writeFileSync(f,html);await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const fd=S+'/ovf';fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);
for(let i=0;i<450;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
fs.unlinkSync(f);await b.close();console.log('ok')})();
