const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="${process.argv[2]||2}"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 for(let y=0;y<3;y++){
 for(let k=0;k<60;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await pg.evaluate(()=>{__gm.S.owner=Math.max(__gm.S.owner,70);});await A('tab','home');await A('sim','999');await A('offerReject');await A('pressSkip');await A('ultOk');}
 for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
 await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='건너뛰기');b&&b.click();});
 await A('gmRenew');await A('postOk');await A('doOff');await pg.waitForTimeout(100);
 const mine=await pg.evaluate(()=>{const S=__gm.S;return S.fa.map(id=>S.players[id]).filter(p=>p&&p.prev===S.user).map(p=>({id:p.id,n:p.name,g:p.faGrade,o:0}));});
 console.log('Y',y,'my FAs',JSON.stringify(mine));
 for(let d=0;d<8;d++){await A('faDay');}
 await A('tab','fa');await A('closeFA');await pg.waitForTimeout(100);
 console.log(' compLog',await pg.evaluate(()=>JSON.stringify((__gm.S.compLog||[]).filter(t=>t.startsWith(__gm.S.teams[__gm.S.user].city)))),'pick',await pg.evaluate(()=>(__gm.S.compPick||[]).length));
 console.log(' where',await pg.evaluate(ids=>ids.map(x=>{const p=__gm.S.players[x.id];return x.n+':'+(p?(p.team==null?(__gm.S.fa.includes(p.id)?'FA':'gone'):p.team):'del')+':'+(p&&p.prev);}).join(' '),mine));
 await A('tab','home');console.log(' home card after close',await pg.evaluate(()=>[document.querySelectorAll('[data-act=compMoney],[data-act=compModeP]').length,(__gm.S.compPick||[]).length]));await A('newSeason');console.log(' newSeason blocked?',await pg.evaluate(()=>__gm.S.phase));for(let j=0;j<8;j++){if(!(await A('compModeP')))break;await pg.evaluate(()=>{const b=document.querySelector('[data-act=compTake]');b&&b.click();});}for(let j=0;j<8;j++)if(!(await A('compMoney')))break;for(let i=0;i<6;i++){if(!(await A('sd2Submit')))if(!(await A('sd2Pass')))break;}await A('dauto');await pg.waitForTimeout(100);
 if(!(await A('newSeason'))){await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);while(t.roster.length>65){const id=t.roster.pop();S.players[id].team=null;}});await A('tab','home');await A('newSeason');}
 await pg.waitForTimeout(100);
 const left=await pg.evaluate(ids=>ids.filter(x=>__gm.S.fa.includes(x.id)).map(x=>x.n),mine);console.log(' still FA at season start',left,'compLog2',await pg.evaluate(()=>JSON.stringify((__gm.S.compLog||[]).filter(t=>t.startsWith(__gm.S.teams[__gm.S.user].city)).slice(-3))),'pick',await pg.evaluate(()=>JSON.stringify((__gm.S.compPick||[]).map(c=>c.name))));
 }
 console.log('season FA news',await pg.evaluate(()=>__gm.S.news.map(n=>n.t).filter(t=>/시즌 중 FA|FA 보상/.test(t)).slice(0,6)));
 console.log('errors',errs);await b.close();})();
