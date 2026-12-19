const {chromium}=require('playwright');
// 단장 경력 복구 → 되돌리기 테스트 (trest.html을 자동 생성)
const fs=require('fs'),path=require('path');
{let s=fs.readFileSync(path.resolve(__dirname,'../src/game.html'),'utf8');const a="window.__gm={get S(){return S;},";s=s.replace(a,a+"cloud:()=>cloud,act:(x,y)=>act(x,y),SNAP:()=>RESTORE_SNAP,LSK:()=>LS_KEY,");fs.writeFileSync(path.resolve(__dirname,'trest.html'),s);}
(async()=>{const b=await chromium.launch();const errs=[];
 const pg=await b.newPage({viewport:{width:1280,height:900}});pg.on('pageerror',e=>errs.push(e.message));const dl=[];pg.on('dialog',d=>{dl.push(d.message().slice(0,80));d.accept();});
 await pg.goto('file://'+require('path').resolve(__dirname,'trest.html'));await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
 await pg.click('[data-act=startPick][data-arg="3"]');await pg.fill('#gmName','홍길동').catch(()=>{});await pg.click('[data-act=startGo]');await pg.click('[data-act=signGM]');await pg.click('[data-act=secClose]').catch(()=>{});
 await pg.evaluate(()=>{const e=document.querySelector('[data-act=sim][data-arg="25"]');if(e)e.click();});
 const before=await pg.evaluate(()=>[__gm.S.gid,__gm.S.gm,__gm.S.day,__gm.S.teams.find(t=>t.id===__gm.S.user).name]);console.log('before',before);
 await pg.evaluate(()=>{__gm.cloud().boardRestore=JSON.parse(JSON.stringify(Object.values(__gm.SNAP())[0]));__gm.act('careerRestore');});
 await pg.waitForTimeout(300);
 console.log('restored',await pg.evaluate(()=>[__gm.S.gid,__gm.S.gm,__gm.S.year,__gm.S.restoredFrom]),'undo card',!!(await pg.$('[data-act=restoreUndo]')));
 await pg.click('[data-act=restoreUndo]');await pg.waitForTimeout(500);
 console.log('after undo',await pg.evaluate(()=>[__gm.S.gid,__gm.S.gm,__gm.S.day,__gm.S.teams.find(t=>t.id===__gm.S.user).name]));
 console.log('dialogs',dl,'errors',errs);await b.close();})();
