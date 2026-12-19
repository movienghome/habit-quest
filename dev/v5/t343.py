# v13.216 시험 — 같은 뽀모도로 타임 두 줄 정리(w263) · ↩ 어제 일 적음 시각순(w217) · 짝 고름(w241)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const t=newTask({title:'시나리오'});t.dur=180;t.list='Latelier';t.aid='g9';saveTask(t);window.__tid=t.id;
      window.__w=()=>{PM88.t0=Date.now()-(PM88.dur+1000);pTick88(true)};}""")
    pg.wait_for_timeout(800)
    J(pg,"go137(TASKS[window.__tid])")
    for i in range(3):
        J(pg,"window.__w()")
        # 시험은 타이머를 순식간에 돌리니 실제처럼 타임마다 시각을 40분씩 띄움
        J(pg,"""(()=>{const d=DAYS[dateKey()];const a=d.entries.filter(e=>e.kind==='act'&&e.aid==='g9'&&/^🍅/.test(e.note||'')&&!e.fixed336);const e=a[0];if(!e)return;
          const k=d.entries.filter(x=>x.kind==='act'&&x.aid==='g9'&&/^🍅/.test(x.note||'')&&x.fixed336).length,s=15*60+k*40,hm=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);
          e.fixed336=1;e.st=hm(s);e.t=hm(s+25);e.dur=25;const j=d.entries.find(x=>x.kind==='jar'&&x.pk240===e.pk240);if(j){j.st=e.st;j.dur=25}})()""")
        J(pg,"window.__w()");J(pg,"PM88&&PM88.hold==='breakdone'?pAct88('next'):0")
    J(pg,"PM88=null;render()");pg.wait_for_timeout(600)
    q="""(()=>{const d=DAYS[dateKey()];const a=d.entries.filter(e=>e.kind==='act'&&e.aid==='g9'&&/^🍅/.test(e.note||''));
      return {acts:a.length,jars:d.entries.filter(e=>e.kind==='jar'&&/🍅/.test(e.note||'')).length,ns:a.map(e=>e.tm240&&e.tm240.n).sort().join(),xp:P.xp,gold:P.gold,bk:(C.mig263bk||[]).length}})()"""
    r0=J(pg,q);ok(r0['acts']==3 and r0['jars']==3,f'[{tag}] 기준: 정상 3타임이면 건드리지 않음',r0)
    # 다른 기기가 같은 타임을 또 적은 것 흉내 — 같은 pk240(카드+구슬 한 쌍) · 1분 늦은 시각 · 짝표 없는 겹침 줄
    J(pg,"""()=>{const d=DAYS[dateKey()];const es=d.entries.filter(e=>e.kind==='act'&&e.aid==='g9'&&/^🍅/.test(e.note||''));
      const rr=render;render=function(){};
      const add=(src,mut)=>{const c=JSON.parse(JSON.stringify(src));c.id=uid();mut&&mut(c);commit(()=>{applyEntry(d,c)},[d.date])};
      const pj=e=>d.entries.find(j=>j.kind==='jar'&&j.pk240===e.pk240);
      // 1번째 타임: 같은 pk 카드+구슬 한 쌍 더
      add(es[0]);add(pj(es[0]));
      // 2번째 타임: 카드 줄만 1분 늦게(구슬 없음, 같은 pk)
      add(es[1],c=>{const m=/(\\d+):(\\d+)/.exec(c.t);c.t=m[1]+':'+('0'+(+m[2]+1)).slice(-2)});
      // 3번째 타임: 짝표 없고 시각만 겹침
      add(es[2],c=>{delete c.pk240;delete c.tm240;c.cond=2;c.xp=10;c.gold=3});es[2].tm240.n=5;es[2].tm240.mc=2;render=rr}""")
    r1=J(pg,q.replace("bk:","bk0:").replace("(C.mig263bk||[]).length","1"))
    ok(r1['acts']==6 and r1['jars']==4,f'[{tag}] 중복 주입 확인',r1)
    J(pg,"render()");pg.wait_for_timeout(1800)
    r2=J(pg,q)
    ok(r2['acts']==3 and r2['jars']==3,f'[{tag}] 중복 정리 후 카드 3·구슬 3',r2)
    ok(r2['ns']=='1,2,3',f'[{tag}] 타임 번호 1·2·3으로 다시 매김',r2)
    ok(abs(r2['xp']-r0['xp'])<=10 and abs(r2['gold']-r0['gold'])<=5,f'[{tag}] XP·골드가 처음 값으로 돌아옴',(r0['xp'],r2['xp'],r0['gold'],r2['gold']))
    h=J(pg,"""(()=>{const d=DAYS[dateKey()];return d.entries.filter(e=>e.kind==='act'&&e.aid==='g9'&&/^🍅/.test(e.note||'')).map(e=>logRow(d.date,e).replace(/<[^>]*>/g,' ').replace(/\\s+/g,' '))})()""")
    ok(all('타임째' in x for x in h),f'[{tag}] 세 줄 다 n타임째 표시',h)
    # 다시 그려도 더 안 지움
    J(pg,"render()");pg.wait_for_timeout(500)
    ok(J(pg,q)['acts']==3,f'[{tag}] 한 번만 돔')
    # 되돌리기
    n=J(pg,"undoMig263()");J(pg,"render()");pg.wait_for_timeout(500)
    r3=J(pg,q);ok(n>=3 and r3['acts']>=5,f'[{tag}] undoMig263 되돌림(되돌린 줄은 다시 안 지움)',(n,r3))
    # 같은 id로 pLog88 다시 → 카드 안 늘어남
    J(pg,"""()=>{const c=pset88();const r=c.log.find(x=>x.f===1);window.__cnt=DAYS[dateKey()].entries.length;pLog88({id:r.id,k:r.k,s:r.s,f:1,m:0})}""")
    ok(J(pg,"DAYS[dateKey()].entries.length")==J(pg,"window.__cnt"),f'[{tag}] 같은 타임 id 다시 불려도 기록 안 늘어남')
    # ↩ 어제 일 적음 시각순
    J(pg,"""(()=>{const y=addDays(dateKey(),-1);DAYS[y]=DAYS[y]||{date:y,entries:[]};
      DAYS[y].entries.push({id:uid(),kind:'act',type:'good',name:'소급A',t:'23:30',xp:0,gold:0,cond:0,late:true,wd:dateKey(),wt:'17:36'});
      const d=DAYS[dateKey()];['09:00','12:05','20:10'].forEach((t,i)=>d.entries.push({id:uid(),kind:'act',type:'good',name:'오늘일'+i,t,xp:0,gold:0,cond:0}));
      save(y);location.hash='home';render()})()""");pg.wait_for_timeout(800)
    seq=J(pg,"""[...homeLog.children].map(li=>{const n=li.querySelector('.num');return (li.classList.contains('lt217')?'R':'-')+((n&&n.textContent.match(/\\d{1,2}:\\d{2}/)||[''])[0])}).filter(x=>x.length>1)""")
    iR=[i for i,x in enumerate(seq) if x[0]=='R'];
    times=[x[1:] for x in seq]
    def key(t):
        h,m=t.split(':');return int(h)*60+int(m)
    inord=all(key(times[i])>=key(times[i+1]) for i in range(len(times)-1)) if all(times) else False
    ok(len(iR)==1 and iR[0]>0 and inord,f'[{tag}] ↩ 줄이 17:36 자리(20:10 아래·12:05 위)에 시각 내림차순',seq[:12])
    J(pg,"""(()=>{const y=addDays(dateKey(),-1);const e=DAYS[y].entries.find(x=>x.name==='소급A');e.ut=1;e.wt='';render()})()""");pg.wait_for_timeout(500)
    ok(J(pg,"homeLog.firstElementChild.classList.contains('lt217')"),f'[{tag}] 시각 안 골랐으면 맨 위')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
