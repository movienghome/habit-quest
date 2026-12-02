"""v13.49 — 12/2 사용자 지적 3건
 S1 기준형 카드: 기록하기 줄에 `⇄ 기준형` 글자·테두리 칩이 없고(이름 앞 ⇄/겹 □만), 점수 범위 `🔋+12 ~ −20`만 보임
 S2 홈 오늘 한 일 날짜 칩(오늘·어제·그저께·📅): 다른 탭에서 홈으로 들어오자마자(render 없이) 보임 · 어제 눌러도 그대로
 S3 지금 하면 좋은 것 '가장 낮은 영역'·경보판 '컨디션이 지난주보다'는 컨디션(몸·마음) 영역만 — 진척(작품) 영역은 안 뜸
"""
from h61 import *
import json as J
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw,W=390,H=844)
    # ---------- S1 ----------
    pg.evaluate("""()=>{C.actions.push({id:'mx1',name:'수면 시험',type:'good',area:'body',cond:6,gold:0,xp:0,opts:[{id:'o1',name:'8시간 이상',tp:'good',xp:2,cond:12},{id:'o2',name:'6시간 미만',tp:'bad',cond:-20}]});save('config');location.hash='#log';render()}""")
    pg.wait_for_timeout(700)
    r=J.loads(pg.evaluate("""()=>{const el=document.querySelector('.act[data-info="act:mx1"]');if(!el)return JSON.stringify({none:1});
      return JSON.stringify({txt:el.innerText,hasLbl:/기준형/.test(el.innerText),rg:/🔋\\+12 ~ −20/.test(el.textContent),mix:el.classList.contains('mix160'),
        pill:[...el.querySelectorAll('.g96,.xp')].some(x=>{const c=getComputedStyle(x);return parseFloat(c.borderTopWidth)>0&&x.textContent.trim()}),
        chkStyle:getComputedStyle(el.querySelector('.chk')).borderTopStyle})}"""))
    ok(not r.get('none'),'S1 기준형 카드 줄이 그려짐')
    ok(not r['hasLbl'],'S1 줄에 `기준형` 글자가 없음',r.get('txt'))
    ok(r['rg'],'S1 점수 범위 🔋+12 ~ −20은 그대로')
    ok(r['mix'] and r['chkStyle']=='double','S1 겹 □(double) 표시는 그대로',r['chkStyle'])
    ok(not r['pill'],'S1 테두리 칩이 없음')
    # 편집 목록 마크 ⇄ 는 그대로
    pg.evaluate("()=>{location.hash='#edit';render()}");pg.wait_for_timeout(500)
    mk=pg.evaluate("()=>{const c=document.querySelector('.dchip [data-aedit=\"mx1\"]'),ch=c&&c.closest('.dchip');return ch?JSON.stringify({m:(ch.querySelector('.bn > b')||{}).textContent,t:ch.textContent}):'none'}")
    mk=J.loads(mk) if mk!='none' else {'m':None,'t':''}
    ok(mk['m']=='⇄' and '기준형' not in mk['t'],'S1 편집 보드 칩은 ⇄ 마크만(글자 없음)',mk)
    # ---------- S2 ----------
    pg.evaluate("()=>{location.hash='#tasks'}");pg.wait_for_timeout(400)
    pg.evaluate("()=>{location.hash='#home'}");pg.wait_for_timeout(500)
    n=pg.evaluate("()=>document.querySelectorAll('.dc142 [data-hl142]').length")
    vis=pg.evaluate("()=>{const b=document.querySelector('.dc142');return !!b&&b.offsetParent!==null&&b.getBoundingClientRect().height>0}")
    ok(n==3 and vis,'S2 다른 탭에서 홈으로 오면 날짜 칩 셋이 바로 보임',(n,vis))
    pg.click('.dc142 [data-hl142="1"]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>ui.hl142===1")and pg.evaluate("()=>document.querySelector('.dc142 h2,.hblock[data-hid=todaylog] h2').textContent")=='어제 한 일','S2 어제 누르면 어제 한 일')
    pg.click('.dc142 [data-hl142="0"]');pg.wait_for_timeout(200)
    # 기록하기 탭에서 기록한 것이 홈 목록에 바로 보임(옛 목록이 안 남음)
    pg.evaluate("()=>{location.hash='#log'}");pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const d=curDay();d.entries=d.entries||[];d.entries.push({id:'hh1',kind:'action',aid:(C.actions[0]||{}).id,t:'12:00',xp:1,gold:0,cond:0,name:'시험 기록'});save(d.date)}""")
    pg.evaluate("()=>{location.hash='#home'}");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>document.querySelectorAll('#homeLog li:not(.empty)').length")>=1,'S2 홈으로 오면 방금 기록도 목록에 있음')
    # ---------- S3 ----------
    r3=J.loads(pg.evaluate("""()=>{const ar=C.areas.map(a=>a.id);const pid='prog187';C.areas.push({id:pid,name:'시험작품',ic:'🎬'});
      C.ak101=Object.assign({},C.ak101||{},{[pid]:'p'});
      C.dailies=[];C.watches=[];C.actions.push({id:'pg187',name:'시험 작품 카드',type:'good',area:pid,cond:10,gold:0,xp:5});
      const real=areaValues;let sug,al;
      try{areaValues=function(d){const o=real.apply(this,arguments);o[pid]=10;return o};
        sug=suggestions().map(s=>s.why||'');al=buildAlerts().map(x=>x[2]||'')}finally{areaValues=real}
      return JSON.stringify({sug,al,cond:C.areas.filter(a=>akOf101(a.id)==='c').map(a=>a.name)})}"""))
    ok(not any('시험작품' in w for w in r3['sug']),'S3 지금 하면 좋은 것에 진척 영역 이름이 없음',r3['sug'])
    ok(not any('시험작품' in w for w in r3['al']),'S3 경보판에 진척 영역 컨디션 문구가 없음',r3['al'])
    r4=J.loads(pg.evaluate("""()=>{C.dailies=[];C.watches=[];const real=areaValues;let sug;try{areaValues=function(d){const o=real.apply(this,arguments);o.body=5;return o};
      C.actions.push({id:'bd187',name:'시험 몸 카드',type:'good',area:'body',cond:7,gold:0,xp:3});sug=suggestions().map(s=>s.why||'')}finally{areaValues=real}return JSON.stringify(sug)}"""))
    ok(any('가장 낮은' in w and '몸' in w for w in r4),'S3 컨디션(몸) 영역이 가장 낮으면 여전히 추천됨',r4)
    bad=[e for e in errs if 'PAGEERR' in e or ('CON' in e and 'favicon' not in e)]
    ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
sys.exit(1 if F else 0)
