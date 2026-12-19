const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900},acceptDownloads:true});pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="4"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 const clr=()=>pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='건너뛰기');b&&b.click();document.querySelectorAll('[id*=upd],[class*=upd-ov]').forEach(e=>e.remove());});
 console.log('dev counts',await pg.evaluate(()=>__gm.S.teams.map(t=>(t.dev||[]).length).join(',')));
 for(let k=0;k<60;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await pg.evaluate(()=>{__gm.S.owner=Math.max(__gm.S.owner,70);});await A('tab','home');await A('sim','999');await A('offerReject');await A('pressSkip');}
 console.log('dev reg news',await pg.evaluate(()=>__gm.S.news.map(n=>n.t).filter(t=>/육성/.test(t)).slice(0,5)));
 console.log('dev futures',await pg.evaluate(()=>{const S=__gm.S;const t=S.teams[S.user];return (t.dev||[]).map(id=>S.players[id]).slice(0,4).map(p=>p.name+' '+(p.fs?JSON.stringify([p.fs.pa,p.fs.outs]):'-'));}));
 for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
 await clr();await pg.waitForTimeout(150);await A('tab','home');await pg.waitForTimeout(100);await clr();
 console.log('rep',await pg.evaluate(()=>JSON.stringify(__gm.S.review&&__gm.S.review.rep)));
 const h=await pg.evaluate(()=>{const c=[...document.querySelectorAll('h2')].find(x=>/시즌 리포트/.test(x.textContent));if(c){c.scrollIntoView();return true;}return false;});console.log('rep card',h);
 await pg.waitForTimeout(100);await pg.screenshot({path:'rep1.png'});
 const dl=pg.waitForEvent('download',{timeout:5000}).catch(()=>null);await A('repImg');const d=await dl;if(d){await d.saveAs(__dirname+'/rep.png');console.log('img saved');}else console.log('no download');
 await A('gmRenew');await A('postOk');await A('doOff');await clr();await pg.waitForTimeout(200);
 for(let d=0;d<8;d++){await A('faDay');}
 await A('tab','fa');await A('closeFA');await pg.waitForTimeout(100);await A('tab','home');
 if(await pg.evaluate(()=>__gm.S.sd2&&!__gm.S.sd2.done)){await A('sd2Submit');for(let i=0;i<4;i++)await A('sd2Pass');}
 await A('dauto');await pg.waitForTimeout(200);
 console.log('pool',await pg.evaluate(()=>[(__gm.S.devPool||[]).length,__gm.S.teams.map(t=>(t.dev||[]).length).join(',')]));
 await A('tab','roster');await pg.waitForTimeout(100);await clr();
 const sid=await pg.evaluate(()=>{const b=document.querySelector('[data-act=devSign]');if(b){const id=b.dataset.arg;b.click();return id;}return null;});console.log('signed',sid);
 const rid=await pg.evaluate(()=>{const b=document.querySelector('[data-act=devReg]:not([disabled])');if(b){const id=b.dataset.arg;b.click();return id;}return null;});
 console.log('reg',rid,await pg.evaluate(id=>{const p=__gm.S.players[id];return p&&[p.dev,__gm.S.teams[__gm.S.user].roster.includes(+id)];},rid));
 await pg.evaluate(()=>{const c=[...document.querySelectorAll('h2')].find(x=>/육성선수/.test(x.textContent));c&&c.scrollIntoView();});await pg.waitForTimeout(100);await pg.screenshot({path:'dev1.png'});
 await A('devCut');await A('devCut');console.log('cut',await pg.evaluate(()=>__gm.S.news[0].t));
 await A('tab','stats');
 console.log('errors',errs);await b.close();})();
