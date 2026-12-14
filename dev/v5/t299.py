# v13.165 시험 — 관리 줄 기본 접힘 · 끝낸 루틴이 머리 할 일에 안 넘어간 경우 스스로 고침(w236)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.rep={f:'d',i:1};h.due=dateKey();h.time='06:30';saveTask(h);location.hash='home';render()}"""
HEAD="()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);return h?h.due:null}"
CHIP="()=>!!document.querySelector('#htList [data-r198]')"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    # 건너뛰기 섞어 완주 → 홈 칩이 바로 사라짐(여러 순서)
    for seq in (['skip','skip','done'],['skip','skip','skip'],['done','skip','done']):
      b,pg=run(pw,W,H);closepops(pg)
      pg.evaluate(SET);pg.wait_for_timeout(800);closepops(pg)
      pg.click('#htList [data-rt198]');pg.wait_for_timeout(600)
      for k in seq:
          pg.evaluate("(k)=>{const b=document.querySelector('#hunt [data-hunt='+k+']');b&&b.click()}",k);pg.wait_for_timeout(700);closepops(pg)
      pg.wait_for_timeout(900)
      td=pg.evaluate("()=>dateKey()")
      ok(pg.evaluate(HEAD)>td,f'{nm} {seq}: 머리 다음 차례로')
      ok(not pg.evaluate(CHIP),f'{nm} {seq}: 홈 칩 바로 사라짐')
      b.close()
    # 끝낸 기록은 있는데 머리가 오늘로 되돌아간(다른 기기 낡은 사본) → 스스로 넘김
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate(SET);pg.wait_for_timeout(800);closepops(pg)
    pg.click('#htList [data-rt198]');pg.wait_for_timeout(600)
    for k in ('skip','skip','skip'):
        pg.evaluate("(k)=>{const b=document.querySelector('#hunt [data-hunt='+k+']');b&&b.click()}",k);pg.wait_for_timeout(700);closepops(pg)
    pg.wait_for_timeout(600)
    pg.evaluate("()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.due=dateKey();saveTask(h);render()}");pg.wait_for_timeout(900)
    ok(pg.evaluate(HEAD)>pg.evaluate("()=>dateKey()"),nm+' 되돌아간 머리도 스스로 넘어감')
    ok(not pg.evaluate(CHIP),nm+' 홈 칩 없음')
    # 기록 없으면 건드리지 않음
    pg.evaluate("()=>{const d=DAYS[dateKey()];d.entries=d.entries.filter(e=>e.kind!=='routine');const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.due=dateKey();saveTask(h);render()}");pg.wait_for_timeout(900)
    ok(pg.evaluate(HEAD)==pg.evaluate("()=>dateKey()"),nm+' 완주 기록 없으면 그대로 오늘')
    b.close()
    # 관리 줄 기본 접힘
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(800)
    r=pg.evaluate("()=>({fold:fold165(),open:!!document.querySelector('#htList .care76 .c76h.f106[aria-expanded=true]'),chips:document.querySelectorAll('#htList .care76 .c76c').length,row:!!document.querySelector('#htList .care76')})")
    ok(r['row'] and r['fold']==1 and not r['open'] and r['chips']==0,nm+' 관리 줄 기본 접힘',r)
    pg.evaluate("()=>{document.querySelector('#htList [data-c106f]').click()}");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>fold165()")==0,nm+' 펴면 펴진 채로')
    pg.evaluate("()=>{render()}");pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>fold165()")==0,nm+' 다시 그려도 사용자 선택 유지')
    # 접고 나서 낡은 기기가 설정을 덮어써도(care76.fold=0) 접힌 채
    pg.evaluate("()=>document.querySelector('#htList [data-c106f]').click()");pg.wait_for_timeout(400)
    pg.evaluate("()=>{const c=cfg76();c.fold=0;c.m165=0;save('config');render()}");pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>!document.querySelector('#htList .care76 .c76h.f106[aria-expanded=true]')"),nm+' 설정이 덮어써져도 접힘 유지')
    b.close()
print('FAILS',len(FAILS),FAILS)
