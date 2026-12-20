# v13.232 시험 — 주 N회 시간표 종일 칸 '마감' 블록(내일)을 우클릭해 🚫 그 날 안/못 함
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
BASE=URL.split('#')[0]
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC')]:
        globals()['URL']=BASE+'#cal'
        b,pg=run(pw,W,H)
        try:
            J(pg,"""()=>{const t=newTask({title:'편집강의시험'});t.rep={f:'x',n:3};t.list='Lpersonal';t.dur=120;
              t.due=addDays(midKey68(),1);saveTask(t);window.__id=t.id;ui.calAnchor=addDays(midKey68(),1);render()}""")
            pg.wait_for_timeout(300)
            J(pg,"()=>{const k=addDays(midKey68(),1);window.__k=k}")
            ok(J(pg,"tasksOn(window.__k).some(t=>t.id===window.__id&&/마감/.test(t.title))"),f'[{tag}] 내일 마감 블록 있음')
            # 우클릭 흉내: 누른 블록 기억 → 메뉴
            J(pg,"""()=>{const el=document.querySelector('[data-ctask="'+window.__id+'"]');window.__has=!!el;
              if(el){const r=el.getBoundingClientRect();el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.left+5,clientY:r.top+5,button:2}))}
              taskMenu61(TASKS[window.__id],200,200)}""")
            pg.wait_for_timeout(150)
            ok(J(pg,"window.__has"),f'[{tag}] 종일 칸에 블록이 그려짐')
            txt=J(pg,"document.body.innerText")
            ok('안/못 함' in txt and '그 날 블록만' in txt,f'[{tag}] 메뉴에 날짜 안/못 함',[l for l in txt.split('\n') if '안/못' in l][:3])
            J(pg,"skipDay270(TASKS[window.__id],window.__k)")
            r=J(pg,"(()=>{const t=TASKS[window.__id];return {due:t.due,k:window.__k,blk:tasksOn(window.__k).some(x=>x.id===window.__id),we:addDays(weekStart(window.__k),6),sk:t.skip61}})()")
            ok(r['blk']==False and r['due']==r['we'],f'[{tag}] 내일 블록 사라지고 마감은 그 주 일요일로',r)
            J(pg,"document.querySelector('#toast button')&&document.querySelector('#toast button').click()");pg.wait_for_timeout(200)
            ok(J(pg,"TASKS[window.__id].due===window.__k"),f'[{tag}] 되돌리기')
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
