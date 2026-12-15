const {chromium}=require('playwright');const fs=require('fs');
const which=process.argv[2];const DUR=process.argv[3]?JSON.parse(process.argv[3]):null;let ci=0;const marks=[];let T0=0;
const W=390,H=844;
const FLOWS={
staff:{title:'Staff walkthrough',sub:'For outreach workers and violence interrupters',steps:[
 ['cap','This is the sign-in screen. In the real app you type your 6-digit passcode here. This demo uses made-up names.'],
 ['tap','text=Open the staff view'],
 ['cap','This is Today, your home screen. It shows the forms you still owe today and when each one is due.'],
 ['scroll',420],['cap','Missed days show here. You can still turn in a late form. Shooting incidents are logged from this screen too.'],
 ['scroll',900],['cap','My week shows each workday: on time, late, missing or day off.'],
 ['scroll',0],
 ['cap','Tap Daily Log to fill out your log for the day.'],
 ['tapfirst','#app [data-go="#/form/daily"]'],
 ['cap','Your name and the date are already filled in. Tap plus to add hours for each activity.'],
 ['plus',0,2],['plus',1,1],['plus',2,1],
 ['scroll',700],['cap','Add your notes for the day. You can use the microphone on your keyboard to talk instead of typing.'],
 ['type','#app textarea','Staff meeting at 1:00. Followed up with two participants by phone.'],
 ['scroll',1200],['cap','Tap Next to move through the 6 steps, then turn it in. Totals add themselves up.'],
 ['tap','#app button:has-text("Next")'],['wait',1500],
 ['hash','#/'],['nav','#/people'],['cap','People is your caseload: your participants, the conflicts you are on, and your key individuals.'],
 ['scroll',500],['cap','From here you can screen a new participant, add a contact note, or log a conflict or mediation.'],
 ['nav','#/forms'],['cap','Forms lists every form in one place, in case you need one that is not on Today.'],
 ['scroll',400],['wait',1200],
 ['nav','#/me'],['cap','Me shows how you are doing: forms turned in on time, contacts and referrals this week, and your calendar.'],
 ['scroll',600],['wait',1500],['scroll',0],
 ['nav','#/'],['cap','To get started: open the staff hub link, sign in with your starter passcode, pick your own passcode, and add the app to your home screen.'],
]},
sup:{title:'Site Supervisor walkthrough',sub:'What the supervisor sees and fills out',steps:[
 ['cap','This demo uses made-up names. In the real app the supervisor signs in with a 6-digit passcode.'],
 ['tap','text=Open the supervisor view'],
 ['cap','Home lists everything that needs follow-up today: missing Daily Logs, incident reports coming due, and the team forms.'],
 ['scroll',500],['cap','Coming up shows your Supervisor Weekly Log, weekly one-on-one notes, and goal reviews that are due.'],
 ['scroll',0],
 ['nav','#/staff'],['cap','Staff shows each person on the team with their on-time rate, missing and late forms, contacts and referrals.'],
 ['scroll',350],['cap','Tap a name to open that person\'s full profile.'],
 ['tapfirst','#app [data-go^="#/staff/"]'],
 ['cap','The profile shows their numbers and a calendar of every workday: on time, late, missing or day off.'],
 ['scroll',600],['wait',1800],
 ['nav','#/people'],['cap','People shows every participant across the team. Filter by staff member, risk level, or overdue items.'],
 ['scroll',450],['wait',1500],
 ['nav','#/review'],['cap','Notes shows what the team is writing and what is trending. Confirm or dismiss each trend. Nothing reaches the City report until it is confirmed.'],
 ['scroll',500],['wait',1500],
 ['nav','#/reports'],['cap','Reports has the City report numbers. Each event, key individual and conflict is counted once, even if several staff log it.'],
 ['scroll',600],['wait',1500],
 ['nav','#/'],['cap','The one form the supervisor fills out is the Supervisor Weekly Log. Open it from Coming up on the Home screen.'],
 ['scroll',500],['tapfirst','#app [data-go]:has-text("Supervisor Weekly Log")'],['wait',1200],['scroll',500],['wait',2000],
]},
dir:{title:'Program Manager walkthrough',sub:'Oversight of the supervisor, the team and the reports',steps:[
 ['cap','This demo uses made-up names and numbers. The Program Manager does not fill out forms. This view is for oversight.'],
 ['tap','text=Open the manager view'],
 ['cap','Home shows what needs follow-up across the whole team, and whether the Supervisor Weekly Log has been turned in.'],
 ['scroll',500],['wait',1800],['scroll',0],
 ['nav','#/staff'],['cap','Staff shows the Site Supervisor and every frontline staff member, with on-time rates and missing forms.'],
 ['scroll',400],['wait',1500],
 ['nav','#/people'],['cap','People shows every participant, who they are assigned to, and anything overdue. Participants appear by ID, not by name.'],
 ['scroll',400],['wait',1200],
 ['nav','#/review'],['cap','Notes surfaces trends from what staff write, such as places and triggers. A leader confirms each one before it counts.'],
 ['nav','#/reports'],['cap','Reports is the City report: community engagements, key individuals and conflicts mediated, each counted once.'],
 ['scroll',500],['cap','Switch between this week, this month, the last 90 days, and the program year that starts July 1.'],
 ['scroll',1100],['cap','You can copy the email to the City, open the Monthly Report, download every form as a spreadsheet, or print to PDF.'],
 ['scroll',0],
 ['gear'],['cap','Settings holds every reminder time and due time. Change one and the whole app follows it.'],
 ['scroll',700],['cap','This is also where text reminders are set, and where days off are marked so they do not count as missing.'],
 ['scroll',1500],['wait',2000],
]}};
(async()=>{const f=FLOWS[which];const b=await chromium.launch();
const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,hasTouch:true,isMobile:true,recordVideo:{dir:'vid/'+which,size:{width:W*2,height:H*2}}});
const p=await c.newPage();T0=Date.now();const errs=[];p.on('pageerror',e=>errs.push('PAGE '+e.message));
await p.goto('file:///home/user/atv-demo/index.html');
await p.addStyleTag({content:`#cap{position:fixed;left:10px;right:10px;bottom:86px;z-index:99999;background:rgba(10,12,15,.93);color:#fff;font:600 15.5px/1.38 Figtree,system-ui,sans-serif;padding:12px 14px;border-radius:8px;border-left:4px solid #5cbcee;pointer-events:none;opacity:0;transition:opacity .25s}
#dot{position:fixed;z-index:99999;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(92,188,238,.45);border:2px solid #fff;pointer-events:none;opacity:0;transition:opacity .2s}
#ttl{position:fixed;inset:0;z-index:100000;background:#0a0c0f;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 30px;font-family:"Bricolage Grotesque",system-ui,sans-serif;transition:opacity .4s}
#ttl b{font-size:34px;line-height:1.1;font-weight:800}#ttl span{font:600 16px/1.4 Figtree,system-ui,sans-serif;color:#8fd0f7;margin-top:14px}#ttl i{font:500 13px Figtree,system-ui,sans-serif;color:#9aa6b2;margin-top:26px;font-style:normal}`});
await p.evaluate(({t,s})=>{const d=document.createElement('div');d.innerHTML=`<div id="ttl"><b>ATV Staff Forms<br>${t}</b><span>${s}</span><i>Demo with made-up names and numbers</i></div><div id="cap"></div><div id="dot"></div>`;document.body.append(...d.children)},{t:f.title,s:f.sub});
await p.waitForTimeout(3200);await p.evaluate(()=>{document.getElementById('ttl').style.opacity=0});await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('ttl').remove());
const cap=async t=>{await p.evaluate(t=>{const c=document.getElementById('cap');c.textContent=t;c.style.opacity=1},t);marks.push((Date.now()-T0)/1000);const d=DUR&&DUR[ci]!=null?DUR[ci]*1000:Math.max(2800,t.length*58);ci++;await p.waitForTimeout(d);};
const hide=()=>p.evaluate(()=>{document.getElementById('cap').style.opacity=0});
const tapLoc=async loc=>{await loc.scrollIntoViewIfNeeded();await p.evaluate(()=>{});await p.waitForTimeout(350);const bb=await loc.boundingBox();if(!bb)throw new Error('no box');
 await p.evaluate(({x,y})=>{const d=document.getElementById('dot');d.style.left=x+'px';d.style.top=y+'px';d.style.opacity=1},{x:bb.x+bb.width/2,y:bb.y+bb.height/2});await p.waitForTimeout(550);
 await loc.click({timeout:4000});await p.evaluate(()=>{document.getElementById('dot').style.opacity=0});await p.waitForTimeout(900);};
for(const s of f.steps){try{
 if(s[0]==='cap')await cap(s[1]);
 else if(s[0]==='wait')await p.waitForTimeout(s[1]);
 else if(s[0]==='scroll'){await hide();await p.evaluate(y=>scrollTo({top:y,behavior:'smooth'}),s[1]);await p.waitForTimeout(1100);}
 else if(s[0]==='tap'){await hide();await tapLoc(p.locator(s[1]).first());}
 else if(s[0]==='tapfirst'){await hide();await tapLoc(p.locator(s[1]).first());await p.evaluate(()=>scrollTo(0,0));}
 else if(s[0]==='nav'){await hide();await tapLoc(p.locator(`nav.tabs button[data-go="${s[1]}"]`));await p.evaluate(()=>scrollTo(0,0));}
 else if(s[0]==='hash'){await hide();await p.evaluate(h=>{location.hash=h},s[1]);await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0));}
 else if(s[0]==='gear'){await hide();await tapLoc(p.locator('.top .gear'));await p.evaluate(()=>scrollTo(0,0));}
 else if(s[0]==='plus'){const l=p.locator('#app button:text-is("+")').nth(s[1]);for(let i=0;i<s[2];i++)await tapLoc(l);}
 else if(s[0]==='type'){await hide();const l=p.locator(s[1]).first();await l.scrollIntoViewIfNeeded();await l.click();await l.pressSequentially(s[2],{delay:28});await p.waitForTimeout(600);}
}catch(e){errs.push(s.join('|').slice(0,60)+' -> '+e.message.split('\n')[0]);}}
await hide();await p.waitForTimeout(800);
const v=p.video();await c.close();const path=await v.path();fs.renameSync(path,'vid/'+which+'.webm');await b.close();
console.log(which,'errors:',errs.length?errs:'none');fs.writeFileSync('vid/'+which+'.marks.json',JSON.stringify(marks));})();
