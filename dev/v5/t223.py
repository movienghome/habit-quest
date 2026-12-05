"""v13.75 — 끝낸 루틴 ✓ 블록(w195) · 전투 장면 적 고르기(w187·w91) · 홈 오늘 정렬 ⇅(w195)"""
import os,sys,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  b,pg=run(pw,1400,900);closepops(pg);errs.clear()
  J=lambda s:pg.evaluate(s)
  hid=J("""(()=>{const r=C.routines.find(x=>x.id==='r-eos');const h=rtH62(r,true);h.due=dateKey();h.rep={f:'d',i:1};h.time='07:00';saveTask(h);save('config');return h.id})()""")
  J("startRun({routine:C.routines.find(x=>x.id==='r-eos'),p71:1})");pg.wait_for_timeout(700)
  g=0
  while J("!!RUN") and g<20:
    g+=1
    if pg.locator('#huntW').count():pg.fill('#huntW','71.5')
    pg.click('#hunt [data-hunt="done"]');pg.wait_for_timeout(700)
  closepops(pg)
  for i in range(4):
    if pg.is_visible('#levelup'):pg.click('#luOk');pg.wait_for_timeout(300)
  J("closeSheet&&closeSheet()")
  td=J("dateKey()")
  ok(J(f"TASKS['{hid}'].due")!=td,'Eos 머리가 다음 회차로',J(f"TASKS['{hid}'].due"))
  J("location.hash='calendar';C.ui.cal.mode='3day';render()");pg.wait_for_timeout(900)
  bl=J(f"""[...document.querySelectorAll('#calPane .tgcol[data-drop="col:{td}"] .blk')].map(b=>b.className+'::'+b.innerText.replace(/\\n/g,' '))""")
  ok(any('done' in x and 'Eos' in x for x in bl),'오늘 칸에 ✓ Eos 끝낸 블록',bl)
  ok(J(f"""!!document.querySelector('#calPane .tgcol[data-drop="col:{td}"] .blk.done[data-ctask="{hid}"] .ck128.on129')"""),'✓ 표시 붙음')
  top=J(f"""parseFloat(document.querySelector('#calPane .tgcol[data-drop="col:{td}"] .blk.done[data-ctask="{hid}"]').style.top)""")
  ok(abs(top-J("yOf(toMin('07:00'))"))<2,'07:00 자리',top)
  # ✓ 누르면 안내만, 기록 그대로
  n0=J("(today().entries||[]).length")
  pg.click(f'#calPane .blk.done[data-ctask="{hid}"] .ck128.on129');pg.wait_for_timeout(500)
  ok(J("(today().entries||[]).length")==n0,'✓ 눌러도 기록 안 지움',J("document.getElementById('toast').innerText"))
  # 끌어 옮기기 → 완주 기록 ct105
  ok(J(f"setCt105(dateKey(),'{hid}','09:00')"),'끌어 옮기기 기록 찾음')
  J("render()");pg.wait_for_timeout(500)
  top=J(f"""parseFloat(document.querySelector('#calPane .tgcol[data-drop="col:{td}"] .blk.done[data-ctask="{hid}"]').style.top)""")
  ok(abs(top-J("yOf(toMin('09:00'))"))<2,'옮긴 자리 09:00',top)
  pg.screenshot(path='/tmp/probe/cal2.png')
  ok(not [e for e in errs if 'PAGEERR' in e],'오류 없음',errs[:3])
  b.close()
  # ---- 보스 장면
  b,pg=run(pw,1400,900);closepops(pg);errs.clear()
  J=lambda s:pg.evaluate(s)
  J("C.ui.fx186='big';C.ui.fx=true")
  # 보스를 이미 쓰러뜨린 상태로: 큰 XP 기록 넣기
  J("""(()=>{const d=today();d.entries=(d.entries||[]).concat([{id:'zz1',kind:'act',type:'good',name:'큰 일',xp:5000,gold:0,cond:0,area:'life',t:'08:00'}]);})()""")
  ok(J("weekState(dateKey()).dead"),'보스 쓰러진 상태')
  r=J("(()=>{const ok=scene187([{kind:'act',type:'good',name:'명상',xp:10,gold:2}]);const el=document.getElementById('sc187');return [ok,el&&el.querySelector('.enm187').textContent,el&&!!el.querySelector('.en187 svg')]})()")
  ok(r[0] and r[1]=='쫄따구','죽은 보스 대신 쫄따구',r)
  pg.wait_for_timeout(1300)
  ok('이미 쓰러뜨렸어요' in J("document.querySelector('#sc187 .ln187').textContent"),'안내 문구',J("document.querySelector('#sc187 .ln187').textContent"))
  pg.wait_for_timeout(3500)
  # 도전 보스 불러내면 그 보스
  J("(()=>{const S=chalState91();C.chal91={w:weekStart(dateKey()),list:[{n:'시험 보스',c:'#888',base:S.net,hp:100}]};})()")
  J("(()=>{const d=today();d.entries.push({id:'zz2',kind:'act',type:'good',name:'명상',xp:10,gold:0,cond:0,area:'life',t:'09:00'})})()")
  r=J("(()=>{scene187([{kind:'act',type:'good',name:'명상',xp:10,gold:0}]);const el=document.getElementById('sc187');return el.querySelector('.enm187').textContent+'|'+el.querySelector('.hp187 i').style.width})()")
  ok('시험 보스' in r and r.endswith('100%'),'불러낸 도전 보스와 싸움(직전 HP 가득)',r)
  pg.wait_for_timeout(1300)
  r=J("document.querySelector('#sc187 .hp187 i').style.width+'|'+document.querySelector('#sc187 .ln187').textContent")
  ok(r.startswith('90%') and '도전 보스에게' in r,'맞은 뒤 90%',r)
  pg.wait_for_timeout(3500)
  # 이번 주 보스가 살아 있으면 그 보스 + 이번 기록으로 쓰러지면 처치
  J("(()=>{const d=today();d.entries=d.entries.filter(e=>!/^zz/.test(e.id));C.chal91=null})()")
  hp=J("(()=>{const w=weekState(dateKey());return [w.left,w.hp]})()")
  J(f"(()=>{{const d=today();d.entries.push({{id:'zz3',kind:'act',type:'good',name:'큰 일',xp:{hp[0]},gold:0,cond:0,area:'life',t:'09:00'}})}})()")
  r=J(f"(()=>{{scene187([{{kind:'act',type:'good',name:'큰 일',xp:{hp[0]},gold:0}}]);const el=document.getElementById('sc187');return el.querySelector('.enm187').textContent}})()")
  ok(r==J("bossOf(dateKey()).name"),'살아 있던 이번 주 보스',r)
  pg.wait_for_timeout(1300)
  ok('처치' in J("document.querySelector('#sc187 .ln187').textContent"),'이번 기록으로 쓰러지면 처치 문구',J("document.querySelector('#sc187 .ln187').textContent"))
  ok(not [e for e in errs if 'PAGEERR' in e],'오류 없음',errs[:3])
  b.close()
  # ---- 홈 정렬
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    J=lambda s:pg.evaluate(s)
    J("""(()=>{const td=dateKey(),y=addDays(td,-3);const mk=(title,due,time,prio)=>{const t=newTask({title,due,time,prio});t.status=0;saveTask(t);return t.id};
      mk('ㄱ 지난 14시',y,'14:00',0);mk('ㄴ 지난 시각없음',y,null,0);mk('ㄷ 오늘 9시',td,'09:00',0);mk('ㄹ 오늘 시각없음 중요',td,null,3);mk('ㅁ 오늘 18시',td,'18:00',1);location.hash='home';ui.htMore=1;render()})()""")
    pg.wait_for_timeout(700)
    rows=lambda:J("[...document.querySelectorAll('#htList .trow[data-task]')].map(r=>(r.innerText.match(/([ㄱ-ㅎ]) (지난|오늘)/)||[])[1]).filter(Boolean)")
    ok(J("!!document.querySelector('.htoday [data-hs195]')"),tag+' ⇅ 칩',J("document.querySelector('.htoday [data-hs195]').textContent"))
    rr=rows();ok(rr==['ㄷ','ㄱ','ㅁ','ㄴ','ㄹ'],tag+' 시간순 기본',rr)
    pg.click('.htoday [data-hs195]');pg.wait_for_timeout(300)
    ok(J("document.getElementById('m61').innerText").count('순')>=2,tag+' 메뉴',J("document.getElementById('m61').innerText").replace('\n',' / '))
    pg.click('#m61 [data-m61="1"]');pg.wait_for_timeout(500)
    rr=rows();ok(rr==['ㄱ','ㄴ','ㄷ','ㅁ','ㄹ'],tag+' 지난 것 먼저(예전)',rr)
    J("C.ui.htSort='prio';renderHomeV5()");rr=rows();ok(rr[0]=='ㄹ' and rr[1]=='ㅁ',tag+' 중요도순',rr)
    ok(J("normConfig(JSON.parse(JSON.stringify(C))).ui.htSort")=='prio',tag+' normConfig 뒤에도 남음')
    h=J("(()=>{const r=document.querySelector('.htoday .ptitle').getBoundingClientRect();return r.height})()")
    ok(h<48,tag+' 제목 줄 한 줄',h)
    pg.screenshot(path=f'/tmp/probe/home-{W}.png')
    ok(not [e for e in errs if 'PAGEERR' in e],tag+' 오류 없음',errs[:3])
    b.close()
print('FAILS',len(F))
