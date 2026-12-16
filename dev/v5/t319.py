# v13.191 시험 — 🔮 구슬 통계 시트 · 12/15 시나리오 구슬 보충(한 번짜리) · 묶인 '타임 맞춤' 기록을 한 타임 한 줄로 쪼개고 타임별 점수 다시 매김
exec(open('h61.py').read().replace("pg.goto(URL)","pg.goto(URL,wait_until='commit')"))
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
SEED="""()=>{const d='2026-12-15';DAYS[d]=DAYS[d]||{date:d,entries:[]};DAYS[d].entries=[];
  const a=C.actions.find(x=>x.id==='g9');const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),d));
  const e1=actEntry(a,{n:1});e1.t='17:03';e1.note='🍅 시나리오 집필 25분';commit(()=>{applyEntry(DAYS[d],e1)},[d]);
  const e3=actEntry(a,{n:3});e3.t='16:29';e3.note='📓 오늘 타임 맞춤';commit(()=>{applyEntry(DAYS[d],e3)},[d]);
  ui.off=keep;delete C.mig247;save('config');render()}"""
def go(pg,tag):
    J(pg,"("+SEED+")()");pg.wait_for_timeout(1200);J(pg,"render()");pg.wait_for_timeout(800)
    ok(J(pg,"C.mig247===1"),f'[{tag}] 한 번짜리 이주 표시 켜짐')
    r=J(pg,"""(()=>{const es=DAYS['2026-12-15'].entries;const acts=es.filter(e=>e.kind==='act'&&e.aid==='g9');
      const jars=es.filter(e=>e.jar==='script'&&e.mt==='write'&&!e.an66).reduce((s,e)=>s+(+e.mn||1),0);
      const jn=es.filter(e=>e.jar==='script'&&e.mt==='journal').reduce((s,e)=>s+(+e.mn||1),0);
      return {acts:acts.length,cnt:acts.map(e=>e.tm240&&e.tm240.cnt),m:acts.map(e=>e.tm240&&e.tm240.m).sort((a,b)=>b-a),jars,jn,multi:acts.filter(e=>(e.tm240&&e.tm240.cnt)>1).length,log:(pset88().log||[]).filter(r=>r.d==='2026-12-15'&&r.f===1).length}})()""")
    ok(r['multi']==0,f'[{tag}] 묶인 n번 기록이 없음(한 타임 한 줄)',r)
    ok(r['acts']==4,f'[{tag}] 12/15 카드 기록 4줄',r)
    ok(r['m']==[100,50,40,30],f'[{tag}] 타임별 마음 비율 100·50·40·30',r['m'])
    ok(r['jars']>=4,f'[{tag}] 시나리오 집필 구슬 4개 이상',r)
    ok(r['jn']==1,f'[{tag}] 작업일지 구슬 1개',r)
    # 한 번 더 렌더해도 늘지 않음(멱등)
    J(pg,"render()");pg.wait_for_timeout(500)
    r2=J(pg,"DAYS['2026-12-15'].entries.filter(e=>e.jar==='script').reduce((s,e)=>s+(+e.mn||1),0)")
    ok(r2==r['jars']+r['jn'],f'[{tag}] 다시 그려도 구슬 안 늘어남',r2)
    # 통계 시트
    J(pg,"jarStats247('script')");pg.wait_for_timeout(500)
    t=J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')")
    ok('구슬 통계' in t and '구슬 종류별' in t and '시나리오 집필' in t and '작업일지' in t,f'[{tag}] 통계 시트: 종류별',t[:300])
    ok('최근 14일' in t and '날짜별로 보기' in t and '최근 넣은 구슬' in t,f'[{tag}] 통계 시트: 14일·날짜별·최근 구슬')
    ok('📥' in t or '🍅' in t or '📓' in t or '🃏' in t,f'[{tag}] 들어온 곳 표시')
    J(pg,"closeSheet()")
    J(pg,"location.hash='jars';render()");pg.wait_for_timeout(700)
    ok(J(pg,"!!document.querySelector('[data-js247]')"),f'[{tag}] 유리병 위 줄에 📊 구슬 통계 단추')
    # 되돌리기
    J(pg,"""(()=>{const c=pset88(),f=c.fix242||[];window.__nfix=f.length})()""")
    ok(J(pg,"window.__nfix")>=2,f'[{tag}] 되돌리기 백업이 남음',J(pg,"window.__nfix"))
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:500])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
