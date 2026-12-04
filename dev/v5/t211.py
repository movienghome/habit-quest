"""v13.65 — 12/4 밤 사용자 답: ① 홈 HP 옆 좋은/나쁜 날 칩(▲△▼, 누르면 HP 창) ③ 설명 글 ⓘ 접기(편집·게임 방법 제외)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def chip(pg):return pg.evaluate("()=>{const c=document.querySelector('.ml90 .dc181');return c?{t:c.textContent,k:c.className,tab:c.tabIndex}:null}")
def setup(pg,W):pass
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(700)
    # ---------- ① ----------
    d=pg.evaluate("()=>{const k=gk76();return (DAYS[k]&&(DAYS[k].entries||[]).length)||0}")
    if d==0:ok(chip(pg) is None,tag+' ① 오늘 기록이 없으면 칩 없음')
    pg.evaluate("""()=>{C.actions.push({id:'t211g',name:'시험 좋음',type:'good',area:'body',cond:5,xp:3,gold:0,marble:''},{id:'t211b',name:'시험 나쁨',type:'bad',area:'body',cond:-3,xp:0,gold:0,marble:''},{id:'t211B',name:'시험 큰나쁨',type:'bad',area:'body',cond:-15,xp:0,gold:0,marble:''});save('config');doAction(C.actions.find(a=>a.id==='t211g'),{direct:true});render()}""");pg.wait_for_timeout(800);closepops(pg)
    c=chip(pg);ok(c and c['t']=='▲' and 'good' in c['k'],tag+' ① 좋은 일만 한 날 ▲',c)
    pg.evaluate("()=>{doAction(C.actions.find(a=>a.id==='t211b'),{direct:true});render()}");pg.wait_for_timeout(800);closepops(pg)
    c=chip(pg);ok(c and c['t'] in('△','▼'),tag+' ① 작은 ▼는 △(또는 기준 전이면 ▼)',c)
    kd=pg.evaluate("()=>{const k=gk76();return {bd:badDay(k),sk:skip176(k),on:bdOn176(k)}}");print(kd)
    if kd['on']:ok(c['t']=='△' and 'flaw' in c['k'] and not kd['bd'],tag+' ① 사소한 ▼(−3)는 △ 흠 있는 날',c)
    pg.evaluate("()=>{doAction(C.actions.find(a=>a.id==='t211B'),{direct:true});render()}");pg.wait_for_timeout(800);closepops(pg)
    c=chip(pg);ok(c and c['t']=='▼' and 'bad' in c['k'],tag+' ① 큰 ▼는 ▼ 나쁜 날',c)
    ok(pg.evaluate("()=>document.querySelectorAll('.ml90 .dc181').length")==1,tag+' ① 칩은 하나뿐(다시 그려도 안 늘어남)')
    h=pg.evaluate("()=>{const r=document.querySelector('.ml90').getBoundingClientRect(),c=document.querySelector('.dc181').getBoundingClientRect();return [r.height,c.bottom<=r.bottom+1,c.right<=innerWidth,document.documentElement.scrollWidth<=innerWidth+2]}")
    ok(h[0]<30 and h[1] and h[2] and h[3],tag+' ① 새 줄이 안 늘고 안 넘침',h)
    pg.click('.ml90 .dc181');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>!document.getElementById('pop').hidden&&/HP/.test(document.getElementById('pop').innerText)"),tag+' ① 칩을 누르면 HP 창이 열림')
    pg.evaluate("()=>closeInfo&&closeInfo()");pg.wait_for_timeout(200)
    # ---------- ③ ----------
    pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(900)
    r=pg.evaluate("""()=>{const sec=document.querySelector('section.view[data-view=log]');const out=[];sec.querySelectorAll('.panel').forEach(p=>{const hs=[...p.querySelectorAll('p.help')].filter(x=>x.closest('.panel')===p);if(!hs.length)return;
       const b=p.querySelector('.ib181');out.push({t:(p.querySelector('h2')||{}).textContent,btn:!!b&&!b.hidden,vis:hs.map(h=>h.offsetParent!==null&&h.textContent.trim().length>0),n:hs.length})});return out}""")
    print(r)
    ok(r and all(x['btn'] for x in r),tag+' ③ 기록하기 패널마다 ⓘ',r)
    ok(all(not any(x['vis']) for x in r),tag+' ③ 처음엔 설명 글이 접혀 있음')
    title=r[0]['t'] if r else ''
    # 행동 패널의 ⓘ 누름
    sel="section.view[data-view=log] .panel:has(#actHelp) .ib181"
    pg.click(sel);pg.wait_for_timeout(250)
    v=pg.evaluate("()=>{const p=document.querySelector('section.view[data-view=log] .panel:has(#actHelp)');return [...p.querySelectorAll('p.help')].filter(x=>x.closest('.panel')===p&&x.textContent.trim()).map(h=>h.offsetParent!==null)}")
    ok(v and all(v),tag+' ③ ⓘ를 누르면 그 패널 설명이 한 덩어리로 열림',v)
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(500);pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(700)
    v=pg.evaluate("()=>{const p=document.querySelector('section.view[data-view=log] .panel:has(#actHelp)');return [...p.querySelectorAll('p.help')].filter(x=>x.closest('.panel')===p&&x.textContent.trim()).map(h=>h.offsetParent!==null)}")
    ok(v and all(v),tag+' ③ 화면을 오가도 열림 상태가 세션 동안 유지',v)
    pg.click(sel);pg.wait_for_timeout(250)
    v=pg.evaluate("()=>{const p=document.querySelector('section.view[data-view=log] .panel:has(#actHelp)');return [...p.querySelectorAll('p.help')].filter(x=>x.closest('.panel')===p&&x.textContent.trim()).map(h=>h.offsetParent!==null)}")
    ok(v and not any(v),tag+' ③ 다시 누르면 접힘',v)
    # 다른 화면들
    for view,exp in(('jars',True),('shop',True),('journey',True),('more',True),('gacha',True)):
        pg.evaluate("(v)=>{location.hash=v;render()}",view);pg.wait_for_timeout(700)
        s=pg.evaluate("""(v)=>{const sec=document.querySelector('section.view[data-view='+v+']')||document.querySelector('section.view:not([hidden])');const hs=[...sec.querySelectorAll('.panel p.help,.panel #jarHint')].filter(h=>h.textContent.trim()&&!h.closest('details,.sheet'));return {n:hs.length,shown:hs.filter(h=>h.offsetParent!==null).length,btns:sec.querySelectorAll('.ib181:not([hidden])').length}}""",view)
        ok(s['n']==0 or (s['shown']==0 and s['btns']>0),tag+' ③ %s 화면 설명 접힘+ⓘ'%view,s)
    for view in('edit','guide'):
        pg.evaluate("(v)=>{location.hash=v;render()}",view);pg.wait_for_timeout(800)
        s=pg.evaluate("""(v)=>{const sec=document.querySelector('section.view[data-view='+v+']');return {hid:sec.querySelectorAll('.ib181h').length,btn:sec.querySelectorAll('.ib181').length}}""",view)
        ok(s['hid']==0 and s['btn']==0,tag+' ③ %s 화면은 그대로(접지 않음)'%view,s)
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2"),tag+' 가로로 안 넘침')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F));
