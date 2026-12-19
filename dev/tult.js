const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="4"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 await pg.evaluate(()=>{const o=document.getElementById('updOverlay');if(o)o.remove();const S=__gm.S;S.owner=38;S.fans=35;S.target=3;const t=S.teams[S.user];for(const id of t.roster){const p=S.players[id];if(p.foreign)p.inj=200;}});
 let hit=null;
 for(let k=0;k<40;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await A('tab','home');await A('sim','999');await A('offerReject');await A('pressSkip');
   const u=await pg.evaluate(()=>{const S=__gm.S;return S.ult&&!S.ult.seen?{d:S.day,why:S.ult.why,mid:S.ult.mid,pop:!!document.querySelector('[data-act=ultOk]')}:null;});
   if(u&&!hit){hit=u;console.log('ULT',JSON.stringify(u),'owner',await pg.evaluate(()=>Math.round(__gm.S.owner)));await pg.screenshot({path:'ult1.png'});await A('ultOk');await pg.waitForTimeout(100);await pg.evaluate(()=>scrollTo(0,0));await pg.screenshot({path:'ult2.png'});}}
 console.log('hit',!!hit,'news',await pg.evaluate(()=>__gm.S.news.map(n=>n.t).filter(t=>/최후통첩|교체설/.test(t)).slice(0,3)));
 console.log('errors',errs);await b.close();})();
