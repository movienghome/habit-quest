"""v13.257 — 일기·작업일지 뽀모도로: 25분 못 채워도 여기까지 기록 = 한 타임(f:1)"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const o={};
      for(const name of ['일기 쓰기','작업일지 쓰기','독서']){
        const n0=(C.pomo88&&C.pomo88.log||[]).length;
        PM88={kid:'x',kind:name,phase:'work',run:true,t0:Date.now()-10*60000,acc:0,hold:0,jar:null};
        pStop88(true);
        const l=(C.pomo88.log||[]);const r=l[l.length-1];
        o[name]=[l.length-n0,r&&r.f,r&&r.k]}
      return o}""")
    ok(r['일기 쓰기'][0]==1 and r['일기 쓰기'][1]==1,'일기 쓰기: 10분만 해도 한 타임',r['일기 쓰기'])
    ok(r['작업일지 쓰기'][1]==1,'작업일지 그대로',r['작업일지 쓰기'])
    ok(r['독서'][1]==0,'다른 종류는 그대로 f:0',r['독서'])
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
