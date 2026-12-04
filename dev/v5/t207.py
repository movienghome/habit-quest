"""v13.63 — 컨디션 영역 상세 창(w177) · HP 창 영역별 경보 줄"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c'});C.f5mig148=1;
          if(!C.areas.some(a=>a.id==='mind'))C.areas.push({id:'mind',name:'마음'});C.f6from175=gk76();delete C.f6off175;save('config');
          const d=today();[['몸 A',9],['몸 B',7],['몸 C',5],['몸 D',2],['몸 E',1]].forEach(([n,c])=>applyEntry(d,{kind:'act',type:'good',name:n,cond:c,xp:1,area:'body'}));
          applyEntry(d,{kind:'act',type:'bad',name:'몸 나쁨',cond:-30,xp:0,area:'body'});applyEntry(d,{kind:'act',type:'good',name:'마음 A',cond:30,xp:1,area:'mind'});
          location.hash='home';render()}""");pg.wait_for_timeout(700)
        r=pg.evaluate("()=>{const x=infoFor('area:body');const t=document.createElement('div');t.innerHTML=x.b;return {ok:!!t.querySelector('.ar177'),txt:t.textContent.replace(/\\s+/g,' '),lis:t.querySelectorAll('.ar177 > div > ul > li').length,det:[...t.querySelectorAll('summary')].map(s=>s.textContent.trim())}}")
        ok(r['ok'],f'[{w}] 영역 상세가 새 모양(.ar177)',r['txt'][:120])
        ok(any('그 외' in s for s in r['det']),f'[{w}] 작은 항목은 `그 외 n개`로 접힘',r['det'])
        ok('▲ 올린 것' in r['txt'] and '▼ 내린 것' in r['txt'] and '몸 나쁨' in r['txt'],f'[{w}] 오늘 실제 기록이 점수와 함께 나옴')
        ok('주의가 필요해요' in r['txt'] or '보통이에요' in r['txt'] or '좋아요' in r['txt'],f'[{w}] 맨 위에 상태 문구(아이콘+글자)')
        h=pg.evaluate("()=>{const x=infoFor('hp');const t=document.createElement('div');t.innerHTML=x.b;const e=t.querySelector('.al177');return e?e.textContent.replace(/\\s+/g,' '):null}")
        ok(h and '몸' in h and '마음' in h,f'[{w}] HP 창 맨 위 영역별 경보 줄',h)
        pg.evaluate("()=>openInfo('area:body')");pg.wait_for_timeout(500)
        vis=pg.evaluate("()=>{const e=document.querySelector('.ar177');if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.width),document.documentElement.scrollWidth<=innerWidth+2]}")
        ok(vis and vis[1],f'[{w}] 창이 열리고 가로로 안 넘침',vis)
        pg.evaluate("()=>{try{closeInfo()}catch(e){}}")
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
