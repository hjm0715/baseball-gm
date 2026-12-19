const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 for(const team of [1,6]){
 const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(team+': '+e.message+' | '+(e.stack||'').split('\n').slice(1,4).join(' ')));
 await pg.goto('file://'+require('path').resolve(__dirname,'../src/game.html'));await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="${team}"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 for(let y=0;y<3;y++){
  for(let k=0;k<60;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await A('tab','home');await A('sim','999');await A('offerReject');}
  for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
  await pg.waitForTimeout(200);
  const st=await pg.evaluate(()=>[__gm.S.phase,__gm.S.offStage,__gm.S.fired,JSON.stringify((__gm.S.posting||{}).list||[])]);console.log('year',y,st[0],st[2],await pg.evaluate(()=>JSON.stringify({rank:__gm.S.review&&__gm.S.review.rank,target:__gm.S.target,why:__gm.S.review&&__gm.S.review.fireWhy,lines:__gm.S.review&&__gm.S.review.lines,cash:Math.round(__gm.S.cash),owner:__gm.S.owner})));
  if(st[2]){console.log('fired');break;}
  await A('gmRenew');await A('postOk');await A('doOff');await pg.waitForTimeout(100);
  await A('closeFA');await A('tab','home');for(let i=0;i<6;i++){if(!(await A('sd2Submit')))if(!(await A('sd2Pass')))break;}await A('dauto');await pg.waitForTimeout(100);
  // trim roster if needed
  await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);});
  const st2=await pg.evaluate(()=>[__gm.S.phase,__gm.S.offStage,!!__gm.S.draft,__gm.S.draft&&__gm.S.draft.done]);console.log(' after draft',st2,'recovery?',!!(await pg.$('#rcHome')));
  for(let j=0;j<10;j++)if(!(await A('compMoney')))break;for(let j=0;j<10;j++)if(!(await A('ppDone')))break;
  if(!(await A('newSeason'))){console.log(' newSeason btn missing; roster',await pg.evaluate(()=>__gm.S.teams.find(x=>x.id===__gm.S.user).roster.length));
    await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);while(t.roster.length>65){const id=t.roster.pop();S.players[id].team=null;}});await A('tab','roster');await A('tab','home');await A('newSeason');}
  await pg.waitForTimeout(200);
  console.log(' new season',await pg.evaluate(()=>[__gm.S.phase,__gm.S.year,__gm.S.offStage]),'recovery?',!!(await pg.$('#rcHome')));
 }
 await pg.close();}
 console.log('errors',errs);await b.close();})();
