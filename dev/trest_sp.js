// 선발 휴식 테스트: 같은 에이스를 매일 선발로 밀어 넣었을 때 등판/성적
const fs=require('fs'),path=require('path');
{let s=fs.readFileSync(path.resolve(__dirname,'../src/game.html'),'utf8');const a="window.__gm={get S(){return S;},";s=s.replace(a,a+"simGame:(h,a,r,p)=>simGame(h,a,r,p),spRest:i=>spRest(P(i)),T:i=>T(i),P:i=>P(i),ovr:i=>ovr(P(i)),");fs.writeFileSync(path.resolve(__dirname,'tsp.html'),s);}
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
 const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
 await pg.goto('file://'+path.resolve(__dirname,'tsp.html'));await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click('[data-act=startPick][data-arg="3"]');await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]').catch(()=>{});
 const r=await pg.evaluate(()=>{const S=__gm.S,u=S.user,t=__gm.T(u),ace=t.rot[0],opp=(u+1)%10;const out=[];
   for(let rep=0;rep<2;rep++){const st={};
   for(let g=0;g<40;g++){S.day++;// 매 경기 에이스를 다음 선발로
     if(rep===0){t.rotIdx=0;} const res=__gm.simGame(u,opp,false,true);const x=res.g.find(q=>q.t.id===u);const sp=x.used[0];
     const k=sp===ace?('ace_rest'+Math.min(5,__gm.spRest(ace)===0?0:0)):'other';
     const o=st[sp===ace?'ace':'other']=st[sp===ace?'ace':'other']||{gs:0,outs:0,r:0};o.gs++;o.outs+=x.outs[sp]||0;o.r+=x.runs[sp]||0;}
   for(const k in st){const o=st[k];o.ip=(o.outs/3/o.gs).toFixed(1);o.era=(o.r*27/Math.max(1,o.outs)).toFixed(2);}
   out.push([rep===0?'에이스 강제 매일':'정상 로테이션',JSON.stringify(st)]);}
   return out;});
 console.log(r.join('\n'));
 // 홈 화면 태그
 await pg.evaluate(()=>{const e=document.querySelector('[data-act=tab][data-arg=home]');if(e)e.click();});
 console.log('tag on home',await pg.evaluate(()=>document.body.innerText.match(/선발[^\n]*/g)?.slice(0,3)));
 console.log('errors',errs);await b.close();})();
