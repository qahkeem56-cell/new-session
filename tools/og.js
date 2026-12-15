const {chromium}=require('playwright');const fs=require('fs');
const P=[["staff","Staff walkthrough","How to turn in your daily forms"],["supervisor","Site Supervisor walkthrough","What the supervisor sees and fills out"],["manager","Program Manager walkthrough","Oversight of the team and the City report"]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
for(const [k,t,d] of P){fs.writeFileSync('og.html',`<body style="margin:0;width:1200px;height:630px;background:#080a0c;color:#fff;font-family:system-ui,sans-serif;display:flex;align-items:center;overflow:hidden">
<div style="flex:1;padding:0 0 0 80px"><img src="oglogo.png" style="width:150px;display:block;margin-bottom:34px">
<div style="font-size:64px;font-weight:800;line-height:1.05;letter-spacing:-1px">${t}</div><div style="font-size:30px;color:#8fd0f7;margin-top:22px">${d}</div>
<div style="margin-top:38px;display:inline-flex;align-items:center;gap:14px;background:#5cbcee;color:#04121d;font-weight:800;font-size:28px;padding:14px 26px;border-radius:10px">&#9654; Watch the video</div></div>
<div style="width:330px;margin-right:80px;align-self:flex-start;margin-top:70px;border-radius:26px;overflow:hidden;border:6px solid #2a323b;height:640px"><img src="shot-${k}.png" style="width:100%;display:block"></div></body>`);
await p.goto('file://'+process.cwd()+'/og.html');await p.waitForTimeout(400);await p.screenshot({path:`/home/user/atv-video-site/og-${k}.png`});}
await b.close()})();
