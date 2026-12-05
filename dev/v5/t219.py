"""v13.72 — 몸 목표판(w191): 홈 칩 한 줄·펼침 · 줄별 계산(채소·나쁜 식사·잠·움직임 ●★·잰 날·주 평균) · 보상 기록·되돌림 · 몸무게 주 목표 한 줄 · 돌아보기 판 · ✎ 목표 바꾸기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def ck(pg,sel):
  closepops(pg);pg.click(sel)
SEED="""()=>{const k=dateKey(),s=wkStart190(k);const ks=[];for(let d=s;d<=k;d=addDays(d,1))ks.push(d);
 for(let i=1;i<=7;i++){const d=dayOf(addDays(s,-i));d.weight=88.6-i*0.05}
 ks.forEach((d,i)=>{const D=dayOf(d);D.sl102={b:'23:30',w:'07:00',dr:0,ln:0};D.weight=88.2-i*0.1});
 const ex=C.actions.find(a=>/운동/.test(a.name)&&a.type==='good'),wk=C.actions.find(a=>/걷기/.test(a.name)&&a.type==='good');window.__ex=ex&&ex.id;window.__wk=wk&&wk.id;
 C.ui.collapsed=Object.assign(C.ui.collapsed||{},{meal141:false});C.bg190={veg:2,bad:3,slH:7,slD:1,mv:1,ex:1,wd:1,wdl:0.3};render();return {ex:!!ex,wk:!!wk,n:ks.length}}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(500);r=pg.evaluate(SEED);pg.wait_for_timeout(600)
    ok(r['ex'],tag+' 목업에 운동 카드',r)
    ok(pg.evaluate("()=>!!document.querySelector('#meal141 .gl191')"),tag+' 식사 칸 맨 위 목표 칩 한 줄')
    ok(not pg.evaluate("()=>!!document.querySelector('#meal141 .bd191')"),tag+' 판은 기본 접힘')
    ck(pg,'#meal141 .gl191');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>document.querySelectorAll('#meal141 .bd191 .gr191').length")==5,tag+' 칩 누르면 다섯 줄 펼침')
    st=pg.evaluate("()=>{const s=bgState190(wkStart190(dateKey()));return {sl:s.slN,wd:s.wdN,wa:s.wa,wt:s.wt,pa:s.pa}}")
    ok(st['sl']>=1 and st['wd']>=1 and st['wt'] is not None and abs(st['wt']-(st['pa']-0.3))<0.06,tag+' 잠·잰 날·주 평균 목표(지난주 −0.3)',st)
    # 채소 두 끼 → 채소 목표 채움 보상 + 운동 기록 → 움직임·운동 덤
    for m in('l','d'):
      ck(pg,f'#meal141 [data-m190a={m}]');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190t=veg]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(500)
    pg.evaluate("()=>{const a=C.actions.find(x=>x.id===window.__ex);commit(()=>applyEntry(today(),{kind:'act',type:'good',aid:a.id,name:a.name,xp:1,gold:0,cond:0,area:a.area}))}");pg.wait_for_timeout(800);closepops(pg)
    e=pg.evaluate("()=>{const s=wkStart190(dateKey());return Object.values(DAYS).flatMap(d=>(d.entries||[]).filter(e=>e.kind==='bg190').map(e=>(e.bg190.split('|')[0]===s?'':'old-')+e.bg190.split('|')[1]+':'+e.gold))}")
    ok(any(x.startswith('veg:15') for x in e) and any(x.startswith('move:') for x in e) and any(x.startswith('ex:10') for x in e) and any(x.startswith('sleep:') for x in e) and any(x.startswith('wd:') for x in e),tag+' 채운 줄마다 보상 기록',e)
    ok(len(e)==len(set(e)) and not any(x.startswith('old-') for x in e),tag+' 보상이 두 번 안 붙고 목표판 전 주는 보상 없음',e)
    # 끼니 지우면 채소 보상 되돌림
    ck(pg,'#meal141 .m190.rec');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190x]');pg.wait_for_timeout(600)
    e2=pg.evaluate("()=>Object.values(DAYS).flatMap(d=>(d.entries||[]).filter(e=>e.kind==='bg190').map(e=>e.bg190.split('|')[1]))")
    ok('veg' not in e2,tag+' 끼니를 지워 못 채우면 채소 보상 되돌림',e2)
    # 몸무게 주 목표 한 줄
    pg.evaluate("()=>{const k=dateKey();delete today().weight;render()}");pg.wait_for_timeout(300)
    pg.fill('#w141i','87.0');ck(pg,'#meal141 .wt190 .go');pg.wait_for_timeout(700)
    fb=pg.evaluate("()=>(document.querySelector('#meal141 .fb190')||{}).textContent||''")
    ok('이번 주 평균' in fb and ('이하 ✓' in fb or '남음' in fb),tag+' 몸무게 기록 뒤 주 평균 목표 한 줄',fb)
    # 돌아보기 판
    pg.evaluate("()=>{location.hash='body'}");pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>!!document.querySelector('#bg191 .bd191.full') && document.querySelectorAll('#bg191 .hist191>div').length===4"),tag+' 돌아보기 몸 기록 맨 위 판 + 지난 4주')
    ok(pg.evaluate("()=>document.querySelectorAll('#bg191 .dd191').length")>=3,tag+' 줄마다 월~일 점')
    # ✎ 목표 바꾸기
    ck(pg,'#bg191 [data-bg191e]');pg.wait_for_timeout(400)
    pg.fill('[data-bg191k=veg]','9');ck(pg,'[data-bg191s]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>C.bg190.veg")==9,tag+' ✎ 목표 바꾸기 저장')
    if tag=='폰':
      pg.evaluate("()=>document.getElementById('bg191').scrollIntoView()");pg.wait_for_timeout(200);pg.screenshot(path='/tmp/t219b.png')
      pg.evaluate("()=>{location.hash='home';window.BG191open=true;render()}");pg.wait_for_timeout(600);pg.evaluate("()=>document.getElementById('meal141').scrollIntoView()");pg.screenshot(path='/tmp/t219h.png')
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F))
