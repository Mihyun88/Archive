const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const html=`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden}
#wrap{position:absolute;left:360px;width:1200px;top:480px;height:450px;background:rgba(255,255,255,.92);border-radius:40px;box-shadow:0 18px 44px rgba(0,0,0,.3)}
.base{position:absolute;left:110px;right:110px;top:250px;height:22px;border-radius:11px;background:#e4e4e8}
#fill{position:absolute;left:110px;top:250px;height:22px;border-radius:11px;background:#E8507A;width:0}
.st{position:absolute;top:236px;width:50px;height:50px;margin-left:-25px;border-radius:50%;background:#fff;border:9px solid #cfcfd6;transform:scale(1)}
.st.on{border-color:#E8507A}
.lb{position:absolute;top:300px;width:220px;margin-left:-110px;text-align:center;opacity:0}
.lb b{display:block;font:900 46px Pretendard;color:#222}.lb i{display:inline-block;font:900 34px Pretendard;font-style:normal;color:#fff;background:#E8507A;border-radius:999px;padding:4px 16px;margin-top:6px}
#me{position:absolute;top:120px;font-size:104px;margin-left:-52px;transform:scaleX(-1)}
.home{position:absolute;top:300px;width:200px;margin-left:-100px;text-align:center;font:900 40px Pretendard;color:#555}
#title{position:absolute;left:0;right:0;top:26px;text-align:center;font:900 46px Pretendard;color:#E8507A;opacity:0}
.dot{position:absolute;top:226px;width:12px;height:8px;border-radius:4px;background:#E8507A;opacity:.5}
</style></head><body><div id="wrap"><div id="title">🚶 전부 걸어서 가요</div><div class="base"></div><div id="fill"></div>
<div class="home" style="left:110px">🏠 여기</div><div class="st on" style="left:110px"></div>
<div class="st" id="s1" style="left:487px"></div><div class="st" id="s2" style="left:864px"></div><div class="st" id="s3" style="left:1090px"></div>
<div class="lb" id="l1" style="left:487px"><b>이대</b><i>도보 5분</i></div>
<div class="lb" id="l2" style="left:864px"><b>세브란스</b><i>도보 10분</i></div>
<div class="lb" id="l3" style="left:1090px"><b>연대</b><i>도보 13분</i></div>
<div id="me">🚶‍♀️</div></div>
<script>
const X0=110,P=[487,864,1090],ARR=[2.0,4.3,6.6],START=0.5;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function xAt(t){if(t<START)return X0;let prev=X0,ps=START;for(let i=0;i<3;i++){const a=ARR[i];const dep=i==0?START:ARR[i-1]+0.25;if(t<dep)return prev;if(t<a){return prev+(P[i]-prev)*((t-dep)/(a-dep));}prev=P[i];}return P[2];}
window.render=function(t){const x=xAt(t);document.getElementById('fill').style.width=(x-X0)+'px';
 const walking=[0,1,2].some(i=>{const dep=i==0?START:ARR[i-1]+0.25;return t>=dep&&t<ARR[i]});
 const me=document.getElementById('me');const bob=walking?Math.abs(Math.sin(t*14))*-14:0;me.style.left=x+'px';me.style.top=(120+bob)+'px';me.style.transform='scaleX(-1) rotate('+(walking?Math.sin(t*14)*6:0)+'deg)';
 for(let i=0;i<3;i++){const s=document.getElementById('s'+(i+1)),l=document.getElementById('l'+(i+1));const k=t-ARR[i];
  if(k>=0){s.classList.add('on');const pop=k<.25?1+Math.sin(k/.25*Math.PI)*.5:1;s.style.transform='scale('+pop+')';const o=Math.min(1,k/.2);l.style.opacity=o;l.style.transform='translateY('+(1-ease(o))*30+'px)';}
  else{s.classList.remove('on');s.style.transform='scale(1)';l.style.opacity=0;}}
 const tt=document.getElementById('title');const k=t-6.9;tt.style.opacity=k>0?Math.min(1,k/.3):0;tt.style.transform='scale('+(k>0&&k<.3?1+(.3-k):1)+')';};
</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const f=path.resolve(__dirname,'_w.html');fs.writeFileSync(f,html);await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const fd=path.resolve(__dirname,'_fr');fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);const FPS=30,DUR=8.5;
for(let i=0;i<FPS*DUR;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 3M -auto-alt-ref 0 도보지하철-가로.webm`);
execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 도보지하철-가로.mov`);
for(const [s,n] of [[45,'a'],[100,'b'],[200,'c'],[254,'d']])fs.copyFileSync(`${fd}/${String(s).padStart(4,'0')}.png`,`/tmp/claude-0/-home-user/85dc4d50-7164-518f-8e7f-5e232a70a7a7/scratchpad/wl_${n}.png`);
fs.rmSync(fd,{recursive:true,force:true});fs.unlinkSync(f);await b.close();console.log('ok')})();
