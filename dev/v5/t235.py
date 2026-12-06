# v13.92 시험 — 할 일 상세에서 이은 카드의 세부 옵션 고르기(w206)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def go(pg,tag):
    pg.evaluate("""()=>{const a={id:'pm206',name:'파라모프',type:'good',area:'work',cond:5,gold:3,xp:32,opts:[{id:'o1',name:'리허설',tp:'good',xp:32,gold:3},{id:'o2',name:'리허설 준비',tp:'good',xp:15,gold:2},{id:'o3',name:'미팅',tp:'good',xp:15,gold:2}]};
      C.actions.push(a);save('config');const t=newTask({title:'선우 미팅'});t.aid='pm206';t.due=dateKey();saveTask(t);window.__t=t.id;openTaskSheet(t.id);ui.tsPanel='card';drawTaskSheet()}""")
    pg.wait_for_timeout(300)
    r=pg.evaluate("""()=>({n:document.querySelectorAll('#av206 [data-av206]').length,sg:[...document.querySelectorAll('#av206 [data-av206]')].filter(b=>/💡/.test(b.innerText)).map(b=>b.dataset.av206),on:[...document.querySelectorAll('#av206 [aria-pressed=true]')].map(b=>b.dataset.av206)})""")
    ok(r['n']==4 and r['sg']==['o3'] and r['on']==[''],f'[{tag}] 카드 아래 옵션 칩(자동+3)·제목의 미팅에 💡',r)
    pg.evaluate("document.querySelector('#av206 [data-av206=o3]').click()");pg.wait_for_timeout(300)
    r=pg.evaluate("()=>({av:TASKS[window.__t].av151,on:[...document.querySelectorAll('#av206 [aria-pressed=true]')].map(b=>b.dataset.av206),xp:taskBase(TASKS[window.__t]).xp})")
    ok(r['av']=='o3' and r['on']==['o3'] and r['xp']==15,f'[{tag}] 미팅을 누르면 t.av151·미리보기 XP 15',r)
    # 끝내기: 직접(✓ 블록 등)도 미팅 옵션으로 기록
    pg.evaluate("()=>{closeSheet();completeTask(TASKS[window.__t],{direct:true})}");pg.wait_for_timeout(300)
    e=pg.evaluate("()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.tid===window.__t);return e&&{vid:e.vid,xp:e.xp}}")
    ok(e and e['vid']=='o3' and 15<=e['xp']<32,f'[{tag}] 직접 끝내면 미팅 옵션 점수로 기록',e)
    # 카드를 바꾸면 옵션 비움
    pg.evaluate("""()=>{const t=newTask({title:'다른 일'});t.aid='pm206';t.av151='o3';saveTask(t);window.__t2=t.id;openTaskSheet(t.id);const s=document.getElementById('tsAid');s.value='';s.dispatchEvent(new Event('change',{bubbles:true}))}""");pg.wait_for_timeout(300)
    v=pg.evaluate("()=>TASKS[window.__t2].av151||null")
    ok(v is None,f'[{tag}] 카드를 없음으로 바꾸면 옵션도 비움',v)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,800,'폰')]:
        b,pg=run(pw,W,H);go(pg,tag);b.close()
print('ERR',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS);sys.exit(1 if FAILS else 0)
