# 테스트용 teco.html 생성: src/game.html에 디버그 접근자(__gm)를 추가하고 경질을 끈 버전
import os
d=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(d,'..','src','game.html'),encoding='utf-8').read()
def R(a,b):
    global s;assert s.count(a)==1,a[:50];s=s.replace(a,b)
R("window.__gm={get S(){return S;},","window.__gm={get S(){return S;},CAP:()=>CAP,ask:i=>askSalary(P(i)),ovr:i=>ovr(P(i)),res:i=>resSalary(P(i)),cp:i=>capPayroll(T(i)),pay:i=>cashPay(T(i)),bud:i=>aiBudget(T(i)),")
R("function fireMid(h){","function fireMid(h){return;")
R("const g=S.gmc;let gmEnd=null,earn=0;","fired=false;fireWhy='';const g=S.gmc;let gmEnd=null,earn=0;")
R("const renew=S.owner>=62||ur<=5;","const renew=true;")
open(os.path.join(d,'teco.html'),'w',encoding='utf-8').write(s)
