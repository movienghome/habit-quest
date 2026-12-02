"""v13.47 — 12/2 사용자 요청: 지난 날 칸의 ○가 어디서든 그 날로 기록 · 카드로 적은 날 끝남 모양(블록·목록) · 잠든 시각 맨 처음 · 위쪽 칩 접기
 A 월 달력 날 목록(.d64)·하루 보기(.trow)의 ○ → 어제 기록(오늘 0건), 칸이 오늘이면 예전처럼 오늘
 B 카드로 적은 날: 월 달력 날 목록 줄이 끝남(✓·done, ○ 없음)
 C 홈 한 일: 잠든 시각(bt151)이 몇 시든 맨 아래(가장 이른 줄)
 D 할 일 칩: 접힘 상태에서 칩 ≤4개, 고른 칩은 보임, 더 ▾ 로 모두 펼침/접힘
"""
from h61 import *
import json as J
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
for W,H in((390,844),(1400,900)):
  print('=== ',W)
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(600);closepops(pg)
    # ---------- A ----------
    r=J.loads(pg.evaluate("""()=>{const td=midKey68(),y=addDays(td,-1);
      const t=newTask({title:'시나리오A'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=25;t.sl91={[y]:'14:00',[td]:'15:00'};saveTask(t);
      const r=newTask({title:'매일체크'});r.rep={f:'d',i:1};r.due=y;r.list='Latelier';saveTask(r);
      C.ui.cal.mode='month';ui.calAnchor=td;ui.calSel=y;save('config');location.hash='cal';renderCal();render();return JSON.stringify({id:t.id,rid:r.id,y,td})}"""));pg.wait_for_timeout(700)
    cnt=lambda id,k:pg.evaluate("([id,k])=>((DAYS[k]||{}).entries||[]).filter(e=>e.tid===id).length",[id,k]) if False else None
    q=lambda id,k:pg.evaluate("([id,k])=>((DAYS[k]||{}).entries||[]).filter(e=>e.tid===id).length",[id,k])
    n=pg.evaluate("(id)=>document.querySelectorAll(`[data-tdone=\"${id}\"]`).length",r['id'])
    ok(n>=1,'A 월 달력 어제 목록에 시나리오 ○가 있음',n)
    pg.evaluate("(id)=>{const b=document.querySelector(`.d64 [data-tdone=\"${id}\"], [data-drop^=\"day:\"] [data-tdone=\"${id}\"]`);b&&b.click()}",r['id']);pg.wait_for_timeout(600)
    ok(q(r['id'],r['y'])==1 and q(r['id'],r['td'])==0,'A 어제 칸 ○ → 어제 1건·오늘 0건',[q(r['id'],r['y']),q(r['id'],r['td'])])
    pg.evaluate("(id)=>{const b=document.querySelector(`#calDay [data-tdone=\"${id}\"], .dp64 [data-tdone=\"${id}\"]`);b&&b.click()}",r['rid']);pg.wait_for_timeout(600)
    ok(q(r['rid'],r['y'])==1 and q(r['rid'],r['td'])==0,'A 어제 칸 반복 할 일 ○ → 어제로 기록',[q(r['rid'],r['y']),q(r['rid'],r['td'])])
    # 오늘 칸은 예전처럼 오늘
    pg.evaluate("(td)=>{ui.calSel=td;renderCal();render()}",r['td']);pg.wait_for_timeout(500)
    pg.evaluate("(id)=>{const b=document.querySelector(`.d64 [data-tdone=\"${id}\"], [data-drop^=\"day:\"] [data-tdone=\"${id}\"]`);b&&b.click()}",r['id']);pg.wait_for_timeout(600)
    ok(q(r['id'],r['td'])==1,'A 오늘 칸 ○ → 오늘 기록(그대로)',q(r['id'],r['td']))
    # ---------- B ----------
    r2=J.loads(pg.evaluate("""()=>{const td=midKey68(),y=addDays(td,-2);
      const a={id:'sn186',name:'시나리오 카드',type:'good',area:'make',cond:2,gold:0,xp:5};C.actions.push(a);save('config');
      const t=newTask({title:'시나리오B'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=25;t.aid='sn186';t.sl91={[y]:'14:00'};saveTask(t);
      const d=dayOf(y);for(let i=0;i<5;i++)d.entries.push({id:'q'+i,kind:'act',aid:'sn186',type:'good',name:'시나리오 카드',t:'14:0'+i,n:1,xp:5});
      ui.calSel=y;ui.calAnchor=y;C.ui.cal.mode='month';location.hash='cal';renderCal();render();return JSON.stringify({id:t.id,y})}"""));pg.wait_for_timeout(700)
    st=pg.evaluate("(id)=>{const e=document.querySelector('#calDay .cd160, .dp64 .cd160');return e?JSON.stringify({c:e.className,ck:!!e.querySelector('[data-tdone=\"'+id+'\"]'),t:e.textContent.trim().slice(0,12)}):'none'}",r2['id'])
    print(st)
    st=J.loads(st) if st!='none' else {'c':'','ck':True}
    ok('cd160' in st['c'] and not st['ck'],'B 카드로 적은 날: 목록 줄이 끝남 모양(○ 없음)',st)
    # ---------- C ----------
    pg.evaluate("()=>{location.hash='#home';render()}");pg.wait_for_timeout(500)
    o=J.loads(pg.evaluate("""()=>{const day=curDay();const mk=(n,t,x)=>Object.assign({id:uid(),kind:'act',aid:'zz',type:'good',name:n,t,xp:1},x||{});
      day.entries.unshift(mk('아침','09:00'),mk('저녁잠','23:30',{sl141:'bt151'}),mk('점심','12:10'));save(day.date);render();homeLog98();
      const ul=document.getElementById('homeLog');return JSON.stringify([...ul.querySelectorAll('li')].map(l=>l.textContent.trim().slice(0,12)).filter(x=>/아침|저녁잠|점심/.test(x)))}"""))
    ok(len(o)==3 and '저녁잠' in o[-1],'C 잠든 시각(23:30)이 한 일 맨 아래(가장 이른 줄)',o)
    # ---------- D ----------
    pg.evaluate("()=>{location.hash='#tasks';render()}");pg.wait_for_timeout(700)
    d=J.loads(pg.evaluate("""()=>{const box=document.getElementById('tChips');const vis=[...box.children].filter(x=>getComputedStyle(x).display!=='none');return JSON.stringify({vis:vis.length,all:box.children.length,tog:!!box.querySelector('.tf160')})}"""))
    ok(d['tog'] and d['vis']<=5,'D 칩 접힘: 5개 이하만 보임',d)
    d3=J.loads(pg.evaluate("""()=>{const bx=document.getElementById('tChips');const v=[...bx.children].filter(x=>getComputedStyle(x).display!=='none');return JSON.stringify({tops:[...new Set(v.map(x=>x.offsetTop))].length,sch:v.some(x=>/시간표/.test(x.textContent)),sw:bx.scrollWidth<=bx.clientWidth+1})}"""))
    ok(d3['tops']==1 and (d3['sch'] or W>600) and d3['sw'],'D 시간표 칩 포함, 기본 칩이 한 줄을 안 넘음',d3)
    pg.evaluate("()=>document.querySelector('.tf160').click()");pg.wait_for_timeout(300)
    d2=J.loads(pg.evaluate("""()=>{const box=document.getElementById('tChips');const vis=[...box.children].filter(x=>getComputedStyle(x).display!=='none');return JSON.stringify({vis:vis.length})}"""))
    ok(d2['vis']>=d['all']-1,'D 더 ▾ → 모두 펼침',d2)
    pg.evaluate("()=>document.querySelector('.tf160').click()");pg.wait_for_timeout(300)
    pg.evaluate("()=>document.querySelector('[data-tsel=all]').click()");pg.wait_for_timeout(500)
    pg.evaluate("()=>document.querySelector('.tf160').click()");pg.evaluate("()=>document.querySelector('.tf160').click()");pg.wait_for_timeout(200)
    pg.evaluate("()=>{const x=document.querySelector('[data-tsel=focus]');x&&x.click()}");pg.wait_for_timeout(500)
    sel=pg.evaluate("()=>{const x=document.querySelector('[data-tsel=focus]');return x?getComputedStyle(x).display:'none'}")
    ok(sel!='none','D 고른 칩(집중)은 접어도 보임',sel)
    # E 기록하기 탭 목록: 잠든 시각은 맨 아래
    pg.evaluate("()=>{location.hash='#log';render()}");pg.wait_for_timeout(500)
    e=J.loads(pg.evaluate("""()=>{const day=curDay();const mk=(n,t,x)=>Object.assign({id:uid(),kind:'act',aid:'zz',type:'good',name:n,t,xp:1},x||{});
      day.entries.unshift(mk('E저녁잠','23:30',{sl141:'bt151'}),mk('E아침','09:00'));save(day.date);render();renderLog();
      const lis=[...document.querySelectorAll('#log li')].map(l=>l.textContent);return JSON.stringify({last:(lis[lis.length-1]||'').slice(0,14),n:lis.length})}"""))
    ok('E저녁잠' in e['last'] or '저녁잠' in e['last'],'E 기록하기 탭 목록 맨 아래가 잠든 시각',e)
    b.close()
print('FAILS',len(F),F)
