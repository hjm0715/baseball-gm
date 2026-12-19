const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="2"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 for(let k=0;k<60;k++){const ph=await pg.evaluate(()=>__gm.S.phase);if(ph!=='season')break;await pg.evaluate(()=>{__gm.S.owner=Math.max(__gm.S.owner,70);});await A('tab','home');await A('sim','999');await A('offerReject');await A('pressSkip');await A('ultOk');}
 for(let k=0;k<5&&(await pg.evaluate(()=>__gm.S.phase))==='post';k++){await A('postAll');await A('celebrateDone');await A('toReview');}
 await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='건너뛰기');b&&b.click();});
 await A('gmRenew');await A('postOk');await A('doOff');await pg.waitForTimeout(100);
 console.log(await pg.evaluate(()=>__gm.S.news.map(n=>n.t).filter(t=>/해외파 복귀|KBO로 돌아/.test(t))));
 // force an mlbRet entry for user
 await pg.evaluate(()=>{const S=__gm.S,t=S.teams[S.user];const p=S.players[t.roster.find(i=>!S.players[i].foreign)];t.roster=t.roster.filter(x=>x!==p.id);t.lineup=t.lineup.filter(e=>e.id!==p.id);t.rot=t.rot.filter(x=>x!==p.id);p.team=null;(S.mlbRet=S.mlbRet||[]).push({id:p.id,sal:12.5,yrs:4,city:'LA',why:'4년 계약을 마치고',log:[{y:2027,st:'빅리그 주전'}]});});
 await A('tab','fa');await pg.waitForTimeout(100);await pg.evaluate(()=>{document.querySelectorAll('[id*=upd]').forEach(e=>e.remove());const h=[...document.querySelectorAll('h2')].find(x=>/해외 진출/.test(x.textContent));h&&h.scrollIntoView();});
 console.log(await pg.evaluate(()=>{const h=[...document.querySelectorAll('h2')].find(x=>/해외 진출/.test(x.textContent));return h?h.closest('.card').innerText.slice(0,300):'none';}));
 await pg.screenshot({path:'ret1.png'});
 const ab=await pg.evaluate(()=>{const S=__gm.S;const p=S.fa.map(i=>S.players[i]).find(p=>p&&p.abroad);return p&&p.id;});
 if(ab){await pg.evaluate(id=>{const b=document.querySelector(`[data-act=player][data-arg="${id}"]`);b&&b.click();},ab);await pg.waitForTimeout(100);console.log(await pg.evaluate(()=>[...document.querySelectorAll('.note')].map(n=>n.innerText).find(t=>/복귀한 선수/.test(t))));}
 console.log('errors',errs);await b.close();})();
