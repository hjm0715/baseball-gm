const {chromium}=require('playwright');const F=process.argv[2]||'teco.html';
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await pg.goto('file://'+__dirname+'/'+F);await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="2"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 const dom=()=>pg.evaluate(()=>{const S=__gm.S;return S.fa.map(i=>S.players[i]).filter(p=>p&&!p.foreign&&!p.asia).map(p=>p.id);});
 for(let k=0;k<60;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await pg.evaluate(()=>{__gm.S.owner=Math.max(__gm.S.owner,70);});await A('tab','home');await A('sim','999');await A('offerReject');await A('pressSkip');await A('ultOk');}
 for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
 await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='건너뛰기');b&&b.click();});
 await A('gmRenew');await A('postOk');await A('doOff');await pg.waitForTimeout(100);for(let d=0;d<8;d++)await A('faDay');await A('tab','fa');await A('closeFA');
 await A('tab','home');for(let i=0;i<6;i++){if(!(await A('sd2Submit')))if(!(await A('sd2Pass')))break;}await A('dauto');for(let j=0;j<10;j++)if(!(await A('compMoney')))break;for(let j=0;j<10;j++)if(!(await A('ppDone')))break;
 const before=await dom();
 if(!(await A('newSeason'))){await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);while(t.roster.length>65){const id=t.roster.pop();S.players[id].team=null;}});await A('tab','home');await A('newSeason');}
 const after=await dom();
 const info=await pg.evaluate(ids=>ids.slice(0,40).map(i=>__gm.S.players[i]).filter(Boolean).sort((a,b)=>b.sal-a.sal).slice(0,3).map(p=>p.name),after);
 console.log('domestic FA before start',before.length,'after',after.length,'phase',await pg.evaluate(()=>__gm.S.phase));
 for(let i=0;i<3;i++){await A('tab','home');await A('sim','25');await A('offerReject');await A('pressSkip');await A('ultOk');}
 const mid=await dom();console.log('day',await pg.evaluate(()=>__gm.S.day),'domestic FA still',mid.length,'signed/gone',after.filter(x=>!mid.includes(x)).length);
 console.log('FA tab rows',await (async()=>{await A('tab','fa');await pg.waitForTimeout(100);return pg.evaluate(()=>document.querySelectorAll('[data-act=player]').length);})());
 console.log('errors',errs);await b.close();})();
