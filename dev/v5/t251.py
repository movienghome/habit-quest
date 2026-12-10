# v13.114 시험 — 같은 이름 주 N회 할 일 둘 → 칩 둘 + 창 안내 + 카드 잇기·되돌리기(w214)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    b,pg=run(pw)
    pg.evaluate("location.hash='cal'");pg.wait_for_timeout(600)
    r=pg.evaluate("""()=>{const A=C.actions;const card=A.find(a=>a&&a.good!==false)||A[0];
      const mk=(aid)=>{const t=newTask('빨래');t.rep={f:'x',n:2};if(aid)t.aid=aid;t.dur=30;saveTask(t);return t.id};
      window.__a=mk(card.id);window.__b=mk('');render();
      return {card:card.id,chips:grp99(openTasks().filter(t=>wx91(t))).filter(g=>g.ts.some(x=>x.id===window.__a||x.id===window.__b)).length}}""")
    ok(r['chips']>=2,'카드 다른 같은 이름 둘 → 칩 둘',r)
    pg.evaluate("wkSheet121(window.__a)");pg.wait_for_timeout(300)
    ok(pg.is_visible('.dup214'),'창에 같은 이름 안내')
    pg.click('[data-wkdup214]');pg.wait_for_timeout(500)
    r=pg.evaluate("()=>({same:TASKS[window.__a].aid===TASKS[window.__b].aid,chips:grp99(openTasks().filter(t=>wx91(t))).filter(g=>g.ts.some(x=>x.id===window.__a||x.id===window.__b)).length})")
    ok(r['same'] and r['chips']==1,'잇기 → 한 묶음',r)
    pg.evaluate("document.querySelector('#toast .act, #toast button')&&document.querySelector('#toast .act, #toast button').click()");pg.wait_for_timeout(400)
    r=pg.evaluate("()=>({b:TASKS[window.__b].aid||''})")
    ok(r['b']=='','되돌리기',r)
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:3])
print('FAILS',len(FAILS),FAILS)
