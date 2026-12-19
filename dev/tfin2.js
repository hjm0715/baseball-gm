const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 for(const team of [+process.argv[2]||3]){
 const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(team+': '+e.message+' | '+(e.stack||'').split('\n').slice(1,4).join(' ')));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="${team}"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
const trap=()=>pg.evaluate(()=>{const S=__gm.S;window.__agg=window.__agg||{};if(Object.getOwnPropertyDescriptor(S,'cash').get)return;let v=S.cash;Object.defineProperty(S,'cash',{enumerable:true,configurable:true,get(){return v;},set(n){const d=n-v;const st=(new Error().stack||'').split('\n').slice(2,4).map(x=>x.trim().split(' ')[1]).join('<');__agg[st]=(__agg[st]||0)+d;v=n;}});});
 const dump=async(tag)=>{console.log(tag,await pg.evaluate(()=>{const S=__gm.S;const r=JSON.stringify(Object.entries(window.__agg||{}).map(([k,v])=>[k,Math.round(v*10)/10]).filter(x=>Math.abs(x[1])>=0.5).sort((a,b)=>a[1]-b[1]));window.__agg={};return Math.round(S.cash)+' '+r;}));};
 for(let y=0;y<4;y++){
  await trap();for(let k=0;k<60;k++){await trap();const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await A('tab','home');await A('sim','999');await A('offerReject');}
  for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
  await pg.waitForTimeout(200);
  await dump('SEASON');console.log('FIN',await pg.evaluate(()=>{const S=__gm.S,f=S.fin,r=x=>Math.round((x||0)*10)/10;const o={};for(const k in f)if(typeof f[k]==='number'&&k!=='att'&&k!=='homeG'&&Math.abs(f[k])>=0.1)o[k]=r(f[k]);return JSON.stringify({y:S.year,rank:S.review&&S.review.rank,cash:r(S.cash),fin:o,paySal:r(__gm.S.teams[S.user].roster.reduce((a,id)=>a+(S.players[id].k?S.players[id].k.sal:S.players[id].sal),0)),attAvg:f.homeG?Math.round(f.att/f.homeG):0,fans:Math.round(S.fans)});}));
  const st=await pg.evaluate(()=>[__gm.S.phase,__gm.S.offStage,__gm.S.fired,JSON.stringify((__gm.S.posting||{}).list||[])]);console.log('year',y,st[0],st[2],await pg.evaluate(()=>JSON.stringify({rank:__gm.S.review&&__gm.S.review.rank,target:__gm.S.target,why:__gm.S.review&&__gm.S.review.fireWhy,lines:__gm.S.review&&__gm.S.review.lines,cash:Math.round(__gm.S.cash),owner:__gm.S.owner})));
  if(st[2]){console.log('fired');break;}
  await A('gmRenew');await A('postOk');await A('doOff');await pg.waitForTimeout(100);
  await A('closeFA');await A('tab','home');for(let i=0;i<6;i++){if(!(await A('sd2Submit')))if(!(await A('sd2Pass')))break;}await A('dauto');await pg.waitForTimeout(100);
  // trim roster if needed
  await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);});
  const st2=await pg.evaluate(()=>[__gm.S.phase,__gm.S.offStage,!!__gm.S.draft,__gm.S.draft&&__gm.S.draft.done]);console.log(' after draft',st2,'recovery?',!!(await pg.$('#rcHome')));
  if(!(await A('newSeason'))){console.log(' newSeason btn missing; roster',await pg.evaluate(()=>__gm.S.teams.find(x=>x.id===__gm.S.user).roster.length));
    await pg.evaluate(()=>{const S=__gm.S,t=S.teams.find(x=>x.id===S.user);while(t.roster.length>65){const id=t.roster.pop();S.players[id].team=null;}});await A('tab','roster');await A('tab','home');await A('newSeason');}
  await pg.waitForTimeout(200);
  await dump('OFFSEASON');console.log(' new season',await pg.evaluate(()=>[__gm.S.phase,__gm.S.year,__gm.S.offStage]),'recovery?',!!(await pg.$('#rcHome')));
 }
 await pg.close();}
 console.log('errors',errs);await b.close();})();
