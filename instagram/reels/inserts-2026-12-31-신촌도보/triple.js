const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const html=`<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;background:transparent;font-family:Pretendard;position:relative;overflow:hidden}
#wrap{position:absolute;left:360px;width:1200px;top:430px;height:500px;background:rgba(255,255,255,.94);border-radius:40px;box-shadow:0 18px 44px rgba(0,0,0,.3)}
#title{position:absolute;left:0;right:0;top:30px;text-align:center;font:900 60px Pretendard;color:#222}
#title b{color:#E8507A}
.st{position:absolute;top:150px;width:300px;margin-left:-150px;text-align:center;opacity:0}
.circ{width:150px;height:150px;margin:0 auto;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:900 40px Pretendard;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.2)}
.nm{font:900 48px Pretendard;color:#222;margin-top:16px}.ln{display:inline-block;font:800 28px Pretendard;color:#fff;border-radius:999px;padding:4px 16px;margin-top:6px}
#walk{position:absolute;left:0;right:0;bottom:-46px;text-align:center;opacity:0}
#walk span{display:inline-block;background:#E8507A;color:#fff;font:900 52px Pretendard;padding:14px 40px;border-radius:999px;box-shadow:0 10px 26px rgba(0,0,0,.3)}
</style></head><body><div id="wrap"><div id="title">🚇 <b>트리플</b> 역세권</div>
<div class="st" id="a" style="left:250px"><div class="circ" style="background:#00A84D">2</div><div class="nm">이대역</div><span class="ln" style="background:#00A84D">2호선</span></div>
<div class="st" id="b" style="left:600px"><div class="circ" style="background:#00A84D">2</div><div class="nm">신촌역</div><span class="ln" style="background:#00A84D">2호선</span></div>
<div class="st" id="c" style="left:950px"><div class="circ" style="background:#77C4A3;font-size:34px">경의</div><div class="nm">신촌기차역</div><span class="ln" style="background:#77C4A3">경의중앙선</span></div>
<div id="walk"><span>🚶 모두 도보권</span></div></div>
<script>
window.render=function(t){[['a',.3],['b',.8],['c',1.3]].forEach(([id,s])=>{const e=document.getElementById(id);const k=t-s;if(k<0){e.style.opacity=0;return}
 const p=Math.min(1,k/.35);const sc=k<.35?0.4+0.6*p+Math.sin(p*Math.PI)*.25:1;e.style.opacity=Math.min(1,k/.15);e.style.transform='scale('+sc+')';});
 const w=document.getElementById('walk');const k=t-3.0;w.style.opacity=k>0?Math.min(1,k/.2):0;w.style.transform='translateY('+(k>0&&k<.3?(1-k/.3)*40:0)+'px) scale('+(k>0&&k<.3?1.15-k/2:1)+')';};
</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const f=path.resolve(__dirname,'_t.html');fs.writeFileSync(f,html);await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const fd=path.resolve(__dirname,'_fr');fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd);const FPS=30,DUR=6;
for(let i=0;i<FPS*DUR;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`${fd}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le 트리플역세권-가로.mov`);
execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fd}/%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 3M -auto-alt-ref 0 트리플역세권-가로.webm`);
execSync(`ffmpeg -y -loglevel error -f lavfi -i color=c=0x00FF00:s=1920x1080:d=${DUR}:r=${FPS} -framerate ${FPS} -i ${fd}/%04d.png -filter_complex "[0][1]overlay=shortest=1,format=yuv420p" -c:v libx264 -crf 18 트리플역세권-가로-그린스크린.mp4`);
fs.copyFileSync(`${fd}/0179.png`,'/tmp/claude-0/-home-user/85dc4d50-7164-518f-8e7f-5e232a70a7a7/scratchpad/tr.png');
fs.rmSync(fd,{recursive:true,force:true});fs.unlinkSync(f);await b.close();console.log('ok')})();
