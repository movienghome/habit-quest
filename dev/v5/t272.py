# v13.138 시험 — 홈 내일·모레 보기에 루틴·일퀘·관리 칩(w230)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{const td=dateKey(),k=addDays(td,1);
      const a=newTask({title:'내일일반',due:k});a.status=0;saveTask(a);
      const q=newTask({title:'내일일퀘',due:k});q.status=0;q.quest=true;q.rep={f:'d',i:1};saveTask(q);
      const c=newTask({title:'내일관리',due:k});c.status=0;c.care76=true;c.rep={f:'d',i:3};saveTask(c);
      location.hash='home';ui.htMore=1;render()}""")
    pg.wait_for_timeout(800);closepops(pg)
    pg.evaluate("()=>document.querySelectorAll('#hDay223 .chipbtn')[1].click()");pg.wait_for_timeout(400)
    info=pg.evaluate("()=>({chips:[...document.querySelectorAll('#htList .f230 .c76n')].map(x=>x.innerText.trim()),rows:[...document.querySelectorAll('#htList .trow[data-task]')].map(x=>TASKS[x.dataset.task].title),heads:[...document.querySelectorAll('#htList .f230 .c76h')].map(x=>x.innerText)})")
    print(info)
    ok('내일일반' in info['rows'],nm+' 일반 할 일은 줄로')
    ok('내일일퀘' in ' '.join(info['chips']) and '내일일퀘' not in info['rows'],nm+' 일퀘는 칩')
    ok('내일관리' in ' '.join(info['chips']) and '내일관리' not in info['rows'],nm+' 관리는 칩')
    pg.screenshot(path=f'/tmp/t272-{nm}.png')
    pg.evaluate("()=>document.querySelectorAll('#hDay223 .chipbtn')[0].click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>!document.querySelector('#htList .f230')"),nm+' 오늘엔 이 칩 줄 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
