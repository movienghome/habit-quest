# v13.143 시험 — 홈 내일 칸 관리가 오늘처럼 ▾ 접기·n·+n (w230)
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
      for(let i=0;i<7;i++){const c=newTask({title:'내일관리'+i,due:k});c.status=0;c.care76=true;c.rep={f:'d',i:3};saveTask(c)}
      const q=newTask({title:'내일일퀘',due:k});q.status=0;q.quest=true;q.rep={f:'d',i:1};saveTask(q);
      C.care76=C.care76||{};C.care76.fold=0;location.hash='home';ui.htMore=1;render()}""")
    pg.wait_for_timeout(800);closepops(pg)
    pg.evaluate("()=>document.querySelectorAll('#hDay223 .chipbtn')[1].click()");pg.wait_for_timeout(400)
    g=lambda:pg.evaluate("()=>({fold:!!document.querySelector('#htList .care76.f230 .f106'),head:(document.querySelector('#htList .care76.f230 [data-c230o]')||{}).innerText,chips:document.querySelectorAll('#htList .care76.f230 .c76c').length,more:(document.querySelector('#htList .care76.f230 [data-c230o]:last-child')||{}).innerText,qc:document.querySelectorAll('#htList .q131 .c76c').length})")
    i=g();print(i)
    ok(i['fold'],nm+' 접기 ▾ 단추 있음')
    ok('7' in (i['head'] or ''),nm+' 머리에 개수 7')
    ok(i['chips']==(5 if W<600 else 7) ,nm+' 칩 개수 한도',i['chips'])
    ok(i['qc']>=1,nm+' 일퀘 칩 줄 그대로')
    pg.screenshot(path=f'/tmp/t277-{nm}.png')
    pg.evaluate("()=>document.querySelector('#htList .care76.f230 .f106').click()");pg.wait_for_timeout(500)
    i=g();ok(i['chips']==0 and i['fold'],nm+' 접으면 칩 숨김',i)
    pg.evaluate("()=>document.querySelector('#htList .care76.f230 .f106').click()");pg.wait_for_timeout(500)
    pg.evaluate("()=>document.querySelector('#htList .care76.f230 [data-c230o]').click()");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>/관리/.test((document.querySelector('#sheetC')||document.body).innerText)&&!!document.querySelector('.sh')"),nm+' 머리 누르면 관리 창')
    b.close()
print('FAILS',len(FAILS),FAILS)
