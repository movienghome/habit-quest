# v13.235 시험 — 같은 뽀모도로 타임 두 기기 중복 근본 막기(w272)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
with sync_playwright() as pw:
  for W,H,nm in ((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"""()=>{const t=newTask({title:'시나리오'});t.dur=180;t.list='Latelier';t.aid='g9';saveTask(t);window.__tid=t.id}""");pg.wait_for_timeout(800)
    J(pg,"go137(TASKS[window.__tid])")
    q="""(()=>{const d=DAYS[dateKey()];const es=d.entries.filter(e=>(e.kind==='act'&&e.aid==='g9')||(e.kind==='jar'&&/🍅/.test(e.note||'')));
      return {n:es.length,ids:es.map(e=>e.id).sort(),xp:P.xp,gold:P.gold,log:(pset88().log||[]).length,pe:es.every(e=>/^pe_/.test(e.id))}})()"""
    L0=J(pg,q)['log']
    # ① 비소유 기기(보이는 채): 끝나도 8초 미룸
    J(pg,"PM88.dev='dOther'")
    J(pg,"PM88.t0=Date.now()-(PM88.dur+500);pTick88(true)")
    r=J(pg,q);ok(r['n']==0 and r['log']==L0,nm+' 주인이 아닌 기기는 바로 안 끝냄(8초 미룸)',r)
    J(pg,"PM88.dev='dOther';PM88.t0=Date.now()-(PM88.dur+500);pTick88(true)")
    pg.wait_for_timeout(8300)
    J(pg,"PM88&&PM88.dev==='dOther'&&!PM88.hold?(PM88.t0=Date.now()-(PM88.dur+500),pTick88(true)):0")
    r1=J(pg,q);ok(r1['n']>=1 and r1['pe'] and r1['log']==L0+1,nm+' 8초 뒤엔 끝내고 기록 id가 pe_로 정해짐',r1)
    # ② 두 기기가 같은 타임을 끝낸 것 흉내: 로그 줄·PM88을 되돌려 같은 타임 번호로 다시 끝냄
    s0=J(pg,"PM88&&PM88.s0")
    J(pg,"""()=>{const c=pset88();c.log=[];WAIT213={id:'',t:0};PM88.hold=null;PM88.phase='work';PM88.run=true;PM88.dur=1500000;PM88.acc=0;PM88.dev=DEV136;PM88.t0=Date.now()-1600000}""")
    J(pg,"pTick88(true)");pg.wait_for_timeout(500)
    r2=J(pg,q)
    ok(r2['n']==r1['n'] and r2['ids']==r1['ids'],nm+' 같은 타임을 또 끝내도 기록 줄이 늘지 않음',(r1['n'],r2['n']))
    ok(r2['xp']==r1['xp'] and r2['gold']==r1['gold'],nm+' XP·골드 이중 가산 없음',(r1['xp'],r2['xp'],r1['gold'],r2['gold']))
    # ③ 다음 타임(다른 시작 시각)은 새 id
    J(pg,"""()=>{PM88=null;pStart88(pget88().kinds.find(z=>z.name==='시나리오')||pget88().kinds[0],'work')}""")
    J(pg,"PM88.s0=PM88.s0+7200000;PM88.t0=Date.now()-(PM88.dur+500);pTick88(true)");pg.wait_for_timeout(500)
    r3=J(pg,q);ok(r3['n']>r2['n'] and len(set(r3['ids']))==r3['n'],nm+' 다음 타임은 새 기록(id 달라짐)',r3)
    b.close()
print('FAILS',len(FAILS),FAILS)
