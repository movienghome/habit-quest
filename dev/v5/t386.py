"""v13.263 — 같은 이름 중복 카드 흡수"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for vp in [(390,844),(1280,900)]:
    b,pg=run(pw);pg.set_viewport_size({'width':vp[0],'height':vp[1]});tag='폰' if vp[0]<600 else 'PC'
    r=pg.evaluate("""async()=>{const k=dateKey();
      C.actions.push({id:'mvA',name:'🎬 영화보기',type:'good',area:'make',cond:4,gold:3,xp:10,marble:''},{id:'mvB',name:'영화 보기',type:'good',area:'make',cond:10,gold:10,xp:3,marble:''},{id:'mvC',name:'영화보기',type:'good',area:'make',cond:1,gold:1,xp:1,marble:''});
      DAYS[k]=DAYS[k]||{entries:[]};DAYS[k].entries=DAYS[k].entries||[];DAYS[k].entries.unshift({kind:'act',aid:'mvA',id:'eA',tk:1});
      const t=Object.assign({id:'tmv',title:'영화보기 할일',status:0,list:'Linbox',due:k,aid:'mvA'});TASKS[t.id]=t;
      const G=dupGroups287();return {g:G.map(x=>x.map(a=>a.id))}}""")
    ok(len(r['g'])==1 and sorted(r['g'][0])==['mvA','mvB','mvC'],tag+' 이름 같은 카드 묶음을 찾음(이모지·띄어쓰기 무시)',r)
    r=pg.evaluate("""()=>{location.hash='edit';ui.edit='actions';render();renderEdit();return !!document.querySelector('#editBody .dg287')}""")
    pg.wait_for_timeout(300);ok(r or pg.evaluate("()=>!!document.querySelector('#editBody .dg287')"),tag+' 편집 맨 위에 🔁 묶음 칸')
    r=pg.evaluate("""()=>{const n=absorb287('mvB',['mvA','mvC'],true);const a=C.actions.find(x=>x.id==='mvA'),k=dateKey();
      return {n,mg:a.mg,done:!!a.doneAt,task:TASKS.tmv.aid,ids:[...mgIds151(C.actions.find(x=>x.id==='mvB'))].sort(),left:dupGroups287().length}}""")
    ok(r['n']==2 and r['mg']=='mvB' and r['done'] and r['task']=='mvB' and r['ids']==['mvA','mvB','mvC'] and r['left']==0,tag+' 흡수: 연결 이동·통계 모임·묶음 사라짐',r)
    r=pg.evaluate("""()=>{const x=unabsorb287('mvB');const a=C.actions.find(x=>x.id==='mvA');return {x,mg:a.mg,done:!!a.doneAt,task:TASKS.tmv.aid,left:dupGroups287().length}}""")
    ok(r['x']==2 and not r['mg'] and not r['done'] and r['task']=='mvA' and r['left']==1,tag+' ↩ 풀기: 원래대로',r)
    r=pg.evaluate("""()=>{C.actions.push({id:'mvP',name:'영화 보기',type:'good',area:'mind',cond:1,gold:0,xp:2,marble:'',dur:20,dopa:'rest',dopaOnly:1,effort:'quick'});
      const g=dupGroups287().filter(x=>x.some(a=>a.id==='mvP')).length;const n=absorb287('mvB',['mvP'],true);const K=C.actions.find(x=>x.id==='mvB');const P=C.actions.find(x=>x.id==='mvP');
      const o={g,n,dopa:K.dopa,dur:K.dur,hid:!!P.doneAt};const u=unabsorb287('mvB');return Object.assign(o,{dopa2:K.dopa||null,dur2:K.dur||null,back:!P.doneAt})}""")
    ok(r['g']==1 and r['n']==1 and r['dopa']=='rest' and r['dur']==20 and r['hid'] and r['dopa2'] is None and r['back'],tag+' 도파민 전용 카드 흡수: 남길 카드가 도파민 코스로·풀면 원래대로',r)
    pg.evaluate("()=>{C.actions.forEach(a=>{if(a.mg){delete a.mg;delete a.doneAt}});ui.edit='actions';renderEdit()}");pg.wait_for_timeout(300);pg.locator('#editBody .dg287').first.screenshot(path='/tmp/dg-%s.png'%tag)
    r=pg.evaluate("""()=>{C.actions.forEach(a=>{if(a.id&&a.id.startsWith('mv'))a.doneAt=dateKey()});C.actions.push({id:'mvD',name:'영화 보기',type:'bad',area:'make',cond:1,gold:0,xp:0,marble:''},{id:'mvE',name:'영화보기',type:'good',area:'make',cond:1,gold:0,xp:1,marble:''});ui.edit='actions';renderEdit();return 1}""");pg.wait_for_timeout(400);r=pg.evaluate("()=>[...document.querySelectorAll('#editBody .dg287')].map(x=>x.textContent).join('|')")
    ok(r and '없음' in r and '안 묶은' in r and '영화' in r,tag+' 묶음이 없으면 없음 표시+이름 같은데 종류 다른 카드 알림',r)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,tag+' 오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
