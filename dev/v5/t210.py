"""v13.64 — 12/4 밤 사용자 요청: ① HP 창 `×2`는 보조 영역 몫이지 두 번이 아님 + `↩ 안 함` ② 루틴 단계 `오늘 함 ↩` ③ 기록하기 영역 묶음 용기 접기 ④ 📌 자주 쓰는 영역 글자 ⑤ 카드로 채운 날 블록 희미"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw,1400,900);closepops(pg);errs.clear()
    # ---------- S1·S2: ×2 / ↩ 안 함 ----------
    pg.evaluate("""()=>{C.actions.push({id:'t210a',name:'시험 운동',type:'good',area:'body',ar2:'mind',cond:10,gold:0,xp:5,marble:''});save('config');window.__a=C.actions.find(a=>a.id==='t210a')}""")
    def hp_rows():
        pg.evaluate("()=>{openInfo('hp')}");pg.wait_for_timeout(500)
        return pg.evaluate("()=>[...document.querySelectorAll('#pop .r146')].map(r=>r.textContent.replace(/\\s+/g,' ').trim())")
    pg.evaluate("()=>doAction(__a,{direct:true})");pg.wait_for_timeout(500);closepops(pg)
    rows=[r for r in hp_rows() if '시험 운동' in r]
    ok(len(rows)==1 and '×2' not in rows[0],'S1 한 번 한 카드(보조 영역 있음)는 ×2가 아님',rows)
    ok(rows and '몫' in rows[0] and '안 함' in rows[0],'S1 몫 글자와 ↩ 안 함이 보임',rows)
    pg.evaluate("()=>doAction(__a,{direct:true})");pg.wait_for_timeout(500);closepops(pg)
    rows=[r for r in hp_rows() if '시험 운동' in r]
    ok(len(rows)==1 and '×2' in rows[0],'S1 진짜 두 번 하면 ×2',rows)
    n0=pg.evaluate("()=>(curDay().entries||[]).filter(e=>e.aid==='t210a').length")
    pg.click('#pop .r146:has-text("시험 운동") .un180');pg.wait_for_timeout(700)
    n1=pg.evaluate("()=>(curDay().entries||[]).filter(e=>e.aid==='t210a').length")
    ok(n0==2 and n1==1,'S2 ↩ 안 함 → 가장 최근 1번만 빠짐',(n0,n1))
    rows=[r for r in (pg.evaluate("()=>[...document.querySelectorAll('#pop .r146')].map(r=>r.textContent.replace(/\\s+/g,' ').trim())")) if '시험 운동' in r]
    ok(len(rows)==1 and '×2' not in rows[0],'S2 창이 그대로 열려 새 값으로 다시 그려짐',rows)
    pg.click('#pop .r146:has-text("시험 운동") .un180');pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>(curDay().entries||[]).filter(e=>e.aid==='t210a').length")==0,'S2 한 번 더 누르면 기록이 없어짐')
    # ---------- S3: 루틴 단계 오늘 함 ↩ ----------
    r=pg.evaluate("""()=>{const r=C.routines.find(x=>x.id==='r-morning');const s=r.steps[1],t=TASKS[s.tid];
      const k=gk76();doAction(C.actions.find(a=>a.id===t.aid)||C.actions.find(a=>a.type==='good'),{direct:true});
      const e=(DAYS[k].entries||[]).slice(-1)[0];e.tid=t.id;t.last=k;saveTask(t);
      document.body.insertAdjacentHTML('beforeend','<div id="tz" style="position:fixed;left:0;top:0;z-index:99999;background:#fff">'+stRow62(r,s,1,{})+'</div>');return {tid:t.id,k}}""");pg.wait_for_timeout(500)
    ok(pg.locator('#tz .un180s').count()==1,'S3 단계 줄 `오늘 함`이 ↩ 단추로 바뀜',pg.evaluate("()=>document.getElementById('tz').innerText"))
    pg.evaluate("()=>document.querySelector('#tz .un180s').click()");pg.wait_for_timeout(700)
    left=pg.evaluate("(a)=>[(DAYS[a.k].entries||[]).filter(e=>e.tid===a.tid).length,TASKS[a.tid].last]",r)
    ok(left[0]==0 and not left[1],'S3 누르면 오늘 그 단계 기록이 빠지고 오늘 함도 풀림',left)
    pg.evaluate("()=>document.getElementById('tz').remove()")
    # ---------- S4·S5: 기록하기 영역 묶음 ----------
    pg.evaluate("""()=>{C.actions.push({id:'t210b',name:'시험 용기',type:'good',area:'mind',cond:3,xp:6,gold:0,brave:true,marble:''},{id:'t210c',name:'시험 평범',type:'good',area:'mind',cond:2,xp:2,gold:0,marble:''},{id:'t210d',name:'시험 고정 용기',type:'good',area:'mind',cond:3,xp:6,gold:0,brave:true,marble:''});
      C.pin133=['t210a','t210d'];C.ui.list=Object.assign({},C.ui.list,{group:'area'});save('config');location.hash='log';render()}""");pg.wait_for_timeout(900)
    g=pg.evaluate("""()=>{const G=document.getElementById('actGroups');const el=G.querySelector('[data-info="act:t210b"]'),d=el&&el.closest('details.bv180');
      const inBv=!!d,plain=!!G.querySelector(':scope .acts > [data-info="act:t210c"]');
      const pinHas=!!G.querySelector('.pin133 [data-info="act:t210d"]');
      return {n:G.querySelectorAll('details.bv180').length,inBv,plain,open:d&&d.open,pinHas,sum:d&&d.querySelector('summary').textContent}}""")
    print(g)
    ok(g['inBv'] and g['plain'] and not g['open'],'S4 용기 카드는 접힌 묶음 안, 평범한 카드는 그대로',g)
    ok(g['pinHas'],'S4 📌 자주 쓰는에 있는 용기 카드는 그대로 보임')
    pg.evaluate("()=>document.querySelector('#actGroups [data-info=\"act:t210b\"]').closest('details.bv180').querySelector('summary').click()");pg.wait_for_timeout(300)
    vis=pg.evaluate("()=>{const e=document.querySelector('#actGroups [data-info=\"act:t210b\"]');const r=e.getBoundingClientRect();return r.width>40&&r.height>20}")
    ok(vis,'S4 눌러서 펼치면 용기 카드가 보임(격자 안 깨짐)')
    pg.evaluate("()=>render()");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>{const e=document.querySelector('#actGroups [data-info=\"act:t210b\"]');return !!e&&e.closest('details.bv180').open}"),'S4 다시 그려도 펼침이 유지됨')
    pin=pg.evaluate("()=>[...document.querySelectorAll('#actGroups .pin133 .ar180')].map(x=>x.textContent)")
    ok(len(pin)>=1 and ('몸' in pin or '마음' in pin),'S5 📌 자주 쓰는 카드에 영역 글자',pin)
    ov=pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2");ok(ov,'가로로 안 넘침')
    # ---------- S6: 카드로 채운 날 블록 ----------
    pg.evaluate("""()=>{const td=midKey68();const a=C.actions.find(x=>x.name==='운동');const t=newTask({title:'운동 시험'});t.rep={f:'x',n:2};t.aid=a.id;t.dur=60;t.sl91={[td]:'19:15'};t.list='Lpersonal';saveTask(t);window.__ea=a;location.hash='cal';render()}""");pg.wait_for_timeout(600)
    try:pg.get_by_role('button',name='3일',exact=True).click();pg.wait_for_timeout(600)
    except Exception as e:print('no 3일')
    pg.evaluate("()=>doAction(__ea,{direct:true,vid:(__ea.opts||[])[0]&&__ea.opts[0].id})");pg.wait_for_timeout(600);pg.evaluate("()=>render()");pg.wait_for_timeout(500)
    op=pg.evaluate("()=>{const e=[...document.querySelectorAll('#calMain .blk.cd160')].find(x=>/운동 시험/.test(x.textContent));return e?[+getComputedStyle(e).opacity,/✓/.test(e.textContent)]:null}")
    ok(op and op[0]<=0.6 and op[1],'S6 카드로 채운 날 블록은 ✓ + 끝낸 블록만큼 희미',op)
    real=[e for e in errs if 'PAGEERR' in e];ok(not real,'페이지 오류 없음',real[:2])
    b.close()
print('FAILS',len(F),F)
raise SystemExit(1 if F else 0)
