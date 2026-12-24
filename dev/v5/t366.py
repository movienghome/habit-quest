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
              const bl=doneBlk77(k).filter(o=>o.t.syn275);
              const tdb=doneBlk77(td).length,ents=(DAYS[k].entries||[]).length;
              window.__k=k;return {b0,n:bl.length,title:bl[0]&&bl[0].t.title,time:bl[0]&&bl[0].t.time,dur:bl[0]&&bl[0].t.dur,tdb,ents,st:t.status}}""")
            ok(r['b0']==0 and r['n']==1 and r['title']=='시나리오 쓰기' and r['time']=='10:00',f'[{tag}] 지난 날 카드 기록 → ✓ 블록 1개(계획 제목·시각)',r)
            ok(r['dur']>=50 and r['tdb']==0 and r['st']==0,f'[{tag}] 2타임 길이·오늘엔 안 생김·할 일은 그대로(점수 두 번 안 매김)',r)
            # 캘린더 DOM
            J(pg,"(k)=>{location.hash='cal';ui.calDate=k;render()}",J(pg,'()=>__k'))
            # 월 보기 칸 ✓ 칩 + 열린 칩 없음
            m=J(pg,"""()=>{calState().mode='month';ui.calAnchor=__k;ui.calSel=__k;render();return new Promise(r=>setTimeout(()=>{const mc=document.querySelector(`.mc[data-calday='${__k}']`);
              r({chips:mc?[...mc.querySelectorAll('.cchip')].map(c=>(c.classList.contains('done')?'DONE ':'OPEN ')+c.textContent.trim()):null})},700))}""")
            ok(m['chips'] is not None and sum(1 for c in m['chips'] if c.startswith('DONE') and '시나리오 쓰기' in c)==1 and not any(c.startswith('OPEN') and '시나리오' in c for c in m['chips']),f'[{tag}] 월 보기 칸에 ✓ 시나리오 쓰기 칩 하나(열린 칩 없음)',m)
            # 블록 끌어 옮기기(같은 날 시각) · 카드 기록에 저장
            J(pg,"()=>{calState().mode='week';ui.calAnchor=__k;ui.calSel=__k;render()}");pg.wait_for_timeout(700)
            bb=pg.evaluate("()=>{const b=document.querySelector('#calPane .tgcol[data-drop=\"col:'+__k+'\"] .blk.done[data-drag^=\"done105\"]');if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}")
            ok(bb is not None,f'[{tag}] ✓ 블록에 끌기 손잡이(done105)',bb)
            if bb:
                if W>700:drag(pg,(bb['x']+bb['w']/2,bb['y']+8),(bb['x']+bb['w']/2,bb['y']+8+150))
                else:J(pg,"()=>{const t=doneBlk77(__k).find(o=>o.t.syn275).t;setCt105(__k,t.id,'13:15',50)}")   # 폰은 꾹 눌러 끌기라 시각 창 길(setCt105)로
                pg.wait_for_timeout(500)
                r=J(pg,"()=>{const k=__k;const e=(DAYS[k].entries||[]).find(x=>x.aid==='g9');const b=doneBlk77(k).find(o=>o.t.syn275);return {ct:e&&e.ct105,blk:b&&b.t.time}}")
                ok(r['ct'] and r['ct']!='10:00' and r['blk']==r['ct'],f'[{tag}] 끌어 옮기면 카드 기록 ct105로 저장·블록 시각 따라감',r)
            # 기록을 지우면 블록도 사라짐
            n=J(pg,"""()=>{const k=__k,d=DAYS[k];(d.entries||[]).filter(e=>e.aid==='g9').forEach(e=>removeEntry(k,e.id));return doneBlk77(k).filter(o=>o.t.syn275).length}""")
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
