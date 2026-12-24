# v13.239 시험 — 지난 날 시나리오 카드 기록 → 그날 캘린더 ✓ · 😴 잠 창 날짜 고르기(수면·취침 카드 같이)
exec(open('h61.py').read())
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s,a=None):return pg.evaluate(s,a) if a is not None else pg.evaluate(s)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H);errs.clear()
        try:
            # ① 시나리오 카드 소급
            r=J(pg,"""()=>{const a=C.actions.find(x=>x.id==='g9');const td=dateKey(),k=addDays(td,-3);
              const t=newTask({title:'시나리오 쓰기'});t.due=k;t.time='10:00';t.dur=50;saveTask(t);
              const b0=doneBlk77(k).length;
              ui.off=3;doAction(a,{direct:true});doAction(a,{direct:true});ui.off=0;
              const bl=doneBlk77(k).filter(o=>o.t.syn210);
              const tdb=doneBlk77(td).length,ents=(DAYS[k].entries||[]).length;
              window.__k=k;return {b0,n:bl.length,title:bl[0]&&bl[0].t.title,time:bl[0]&&bl[0].t.time,dur:bl[0]&&bl[0].t.dur,tdb,ents,st:t.status}}""")
            ok(r['b0']==0 and r['n']==1 and r['title']=='시나리오 쓰기' and r['time']=='10:00',f'[{tag}] 지난 날 카드 기록 → ✓ 블록 1개(계획 제목·시각)',r)
            ok(r['dur']>=50 and r['tdb']==0 and r['st']==0,f'[{tag}] 2타임 길이·오늘엔 안 생김·할 일은 그대로(점수 두 번 안 매김)',r)
            # 캘린더 DOM
            J(pg,"(k)=>{location.hash='cal';ui.calDate=k;render()}",J(pg,'()=>__k'))
            # 기록을 지우면 블록도 사라짐
            n=J(pg,"""()=>{const k=__k,d=DAYS[k];(d.entries||[]).filter(e=>e.aid==='g9').forEach(e=>removeEntry(k,e.id));return doneBlk77(k).filter(o=>o.t.syn210).length}""")
            ok(n==0,f'[{tag}] 기록을 지우면 ✓ 블록도 없어짐',n)
            # ② 잠 창 날짜
            J(pg,"()=>{location.hash='home';render()}");pg.wait_for_timeout(400)
            J(pg,"()=>document.querySelector('[data-sl102]').click()");pg.wait_for_timeout(400)
            ok(J(pg,"()=>document.querySelectorAll('#sheetC [data-sl275]').length")==7,f'[{tag}] 잠 창에 날짜 칩 7개')
            J(pg,"()=>{const k=addDays(gk76(),-3);document.querySelector(`#sheetC [data-sl275='${k}']`).click()}");pg.wait_for_timeout(400)
            ok(J(pg,"()=>SL102.k===addDays(gk76(),-3)&&document.querySelectorAll('#sheetC .dt275').length===1"),f'[{tag}] 3일 전 고르면 그날로 창이 바뀜(칩 줄 하나)')
            J(pg,"""()=>{document.querySelector('#sheetC [data-sl102b]').value='01:30';document.querySelector('#sheetC [data-sl102w]').value='07:00';document.querySelector('#sheetC [data-sl102ok]').click()}""");pg.wait_for_timeout(600)
            r=J(pg,"""()=>{const k=addDays(gk76(),-3),d=DAYS[k];return {sl:d.sl102,ents:(d.entries||[]).map(e=>e.sl141).sort(),today:!!(DAYS[gk76()]||{}).sl102,cap:cap102(d).cap}}""")
            ok(r['sl'] and r['sl']['b']=='01:30' and r['ents']==['bt151','q152'] and not r['today'],f'[{tag}] 그날 잠·수면 시간·취침 카드 한 번에 · 오늘은 안 바뀜',r)
            ok(r['cap']<100,f'[{tag}] 그날 몸 최대 반영',r['cap'])
        except Exception as e:ok(False,'예외',repr(e)[:300])
        e=[x for x in errs if 'PAGEERR' in x or 'CON' in x and 'favicon' not in x];ok(not e,f'[{tag}] 콘솔 오류 없음',e[:3])
        b.close()
print('FAILS',len(FAILS),FAILS)
