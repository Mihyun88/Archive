const {chromium}=require('playwright');const fs=require('fs');
const data=JSON.parse(fs.readFileSync('cards.json','utf8'));
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Pretendard,sans-serif;color:#1d1d1f;position:relative}
.card{position:absolute;left:80px;width:920px;top:1080px;min-height:420px;background:#fff;border-radius:40px;box-shadow:0 18px 50px rgba(0,0,0,.28);padding:44px 48px 64px;text-align:center}
.hd{font:800 40px Pretendard;color:#555;margin-bottom:18px}.sub{font:800 38px Pretendard;color:#777;margin:6px 0}
.big{font:900 118px Pretendard;letter-spacing:-3px;line-height:1.1;white-space:nowrap}.pk{color:#E8507A}
.strike{font:800 54px Pretendard;color:#aaa;text-decoration:line-through}
.pill{display:inline-block;background:#E8507A;color:#fff;font:800 40px Pretendard;padding:14px 32px;border-radius:999px;margin-top:20px}
.small{font:700 30px Pretendard;color:#888;margin-top:20px}.note{position:absolute;right:30px;bottom:20px;font:700 26px Pretendard;color:#aaa}
.row{display:flex;justify-content:space-between;align-items:center;font:800 52px Pretendard;padding:16px 28px;border-radius:22px;margin:6px 0}.row.on{background:#FDECF1;color:#E8507A}
.bubble{display:inline-block;background:#FEE500;color:#1d1d1f;font:800 48px Pretendard;word-break:keep-all;padding:30px 40px;border-radius:36px;border-bottom-left-radius:8px;line-height:1.3;max-width:820px}
.xname{font:900 84px Pretendard;letter-spacing:-2px;line-height:1.15}.stamp{display:inline-block;color:#E53935;border:8px solid #E53935;border-radius:20px;font:900 56px Pretendard;padding:4px 22px;transform:rotate(-8deg);margin-bottom:16px}
.fact{font:800 50px Pretendard;color:#E8507A;margin-top:16px}.li{font:800 46px Pretendard;text-align:left;padding:10px 20px}.li b{color:#E53935;margin-right:14px}`;
function html(c){let h='';
 if(c.note)h+=`<div class="note">${c.note}</div>`;
 if(c.x){h+=`<div class="stamp">❌ 안 사요</div><div class="xname">${c.x}</div><div class="fact">${c.fact}</div>`}
 if(c.hd)h+=`<div class="hd">${c.hd}</div>`;
 if(c.bubble)h+=`<div class="bubble">“${c.bubble}”</div>`;
 if(c.rows)h+=c.rows.map((r,i)=>`<div class="row ${c.hi===i?'on':''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('');
 if(c.list)h+=c.list.map(t=>`<div class="li"><b>❌</b>${t}</div>`).join('');
 if(c.strike)h+=`<div class="strike">${c.strike}</div>`;
 if(c.sub)h+=`<div class="sub">${c.sub}</div>`;
 if(c.big)h+=`<div class="big ${c.bigc||''}">${c.big}</div>`;
 if(c.pill)h+=`<div class="pill">${c.pill}</div>`;
 if(c.small)h+=`<div class="small">${c.small}</div>`;
 return `<!doctype html><html><head><meta charset="utf-8"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet"><style>${css}</style></head><body><div class="card">${h}</div></body></html>`;}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
for(const [dir,cards] of Object.entries(data)){fs.mkdirSync(dir,{recursive:true});
 for(const c of cards){await p.setContent(html(c),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  // keep card bottom above 1700 (subtitle zone)
  const hgt=await p.evaluate(()=>document.querySelector('.card').offsetHeight);
  const top=Math.min(1080,1680-hgt);await p.evaluate(t=>document.querySelector('.card').style.top=t+'px',top);
  await p.screenshot({path:`${dir}/${c.n}.png`,omitBackground:true});}}
await b.close();console.log('done')})();
