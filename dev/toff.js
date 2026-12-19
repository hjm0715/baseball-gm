const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+__dirname+'/teco.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click(`[data-act=startPick][data-arg="4"]`);await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]');
 const A=async(a,arg)=>pg.evaluate(([a,arg])=>{const el=document.querySelector(arg!=null?`[data-act="${a}"][data-arg="${arg}"]`:`[data-act="${a}"]`);if(el){el.click();return true;}return false;},[a,arg]);
 await pg.evaluate(()=>{document.querySelectorAll('[id*=upd]').forEach(e=>e.remove());});
 for(let i=0;i<3;i++){await A('tab','home');await A('sim','25');await A('offerReject');await A('pressSkip');await A('ultOk');}
 await A('tab','office');await pg.waitForTimeout(100);await pg.evaluate(()=>{document.querySelectorAll('[id*=upd]').forEach(e=>e.remove());const h=[...document.querySelectorAll('h2')].find(x=>/재정/.test(x.textContent));h&&h.scrollIntoView();});
 await pg.screenshot({path:'off1.png'});console.log(await pg.evaluate(()=>[__gm.S.day,Math.round(__gm.S.bcLeft),document.querySelector('.note')&&[...document.querySelectorAll('.note')].map(n=>n.innerText).find(t=>/예상 수지/.test(t))]));
 console.log('errors',errs);await b.close();})();
