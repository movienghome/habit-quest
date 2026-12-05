"""v13.74 — 기록하기 카드 타일 높이를 모든 칸(📌·⏰·영역 묶음·접힌 용기 카드)에서 같게(v186.css --h196). 예전엔 grid-auto-rows:1fr 때문에 접힌 ⚔ 용기 카드·＋ 추가가 있는 칸은 타일이 2~3배로 늘었음"""
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c',life:'k',money:'m'});C.f5mig148=1;C.mig186={d:1};
 const A=(id,n)=>{if(!C.areas.some(a=>a.id===id))C.areas.push({id,name:n})};A('mind','마음');A('life','생활');A('money','경제');A('grow','성장');
 C.actions=C.actions.filter(a=>a.area!=='grow');
 const L=[
  {id:'p1',name:'수면 시간',type:'good',area:'body',cond:0,xp:0,gold:0,sl152:1,opts:[{id:'a',name:'8시간 이상',tp:'good',cond:12,xp:0,gold:0},{id:'b',name:'6시간 미만',tp:'bad',cond:20,xp:0,gold:0}]},
  {id:'p3',name:'폭식/야식 충동을 참았다',type:'good',area:'body',cond:5,xp:8,gold:3,ar2s:[{a:'mind',p:30}]},
  {id:'g1',name:'파라모프',type:'good',area:'grow',cond:5,xp:32,gold:3,opts:[{id:'a',name:'a',tp:'good',cond:5,xp:32,gold:3},{id:'b',name:'b',tp:'bad',cond:2,xp:0,gold:0}]},
  {id:'g2',name:'영상 공부',type:'good',area:'grow',cond:3,xp:20,gold:10},
  {id:'g3',name:'영어 공부',type:'good',area:'grow',cond:0,xp:12,gold:5},
  {id:'b1',name:'새로운 일을 했다 • 일 제안에 응했다',type:'good',area:'grow',cond:30,xp:100,gold:29,brave:1},
  {id:'b2',name:'운전을 시도했다',type:'good',area:'grow',cond:4,xp:90,gold:20,brave:1},
  {id:'b3',name:'새 배움에 등록했다',type:'good',area:'grow',cond:4,xp:120,gold:30,brave:1},
  {id:'m1',name:'일기쓰기',type:'good',area:'mind',cond:17,xp:17,gold:2,ar2s:[{a:'grow',p:30}]},
  {id:'m2',name:'글쓰기',type:'good',area:'mind',cond:15,xp:15,gold:3},
  {id:'m3',name:'밤에 걱정·뉴스 붙잡기',type:'bad',area:'mind',cond:-10,xp:0,gold:0,ar2s:[{a:'body',p:20}]},
  {id:'m4',name:'명상',type:'good',area:'mind',cond:15,xp:20,gold:0}];
 L.forEach(a=>{a.marble='';C.actions=C.actions.filter(x=>x.id!==a.id);C.actions.push(a)});C.pin133=['p1','p3','m2'];C.tile96=1;save('config');return 1}
"""
M="""()=>{const R=[...document.querySelectorAll('#actGroups .act')].filter(r=>r.offsetParent);const hs=R.map(r=>Math.round(r.getBoundingClientRect().height));
 const clip=R.filter(r=>{const b=r.getBoundingClientRect();return [...r.querySelectorAll('.mxs,.chk,.meta')].some(c=>c.offsetParent&&c.getBoundingClientRect().bottom>b.bottom+1)}).map(r=>r.textContent.trim().slice(0,12));
 const gaps=[...document.querySelectorAll('#actGroups .acts')].filter(b=>b.offsetParent&&!b.closest('.pin133')).map(b=>{const a=[...b.querySelectorAll(':scope>.act')];if(!a.length)return 0;const last=a[a.length-1].getBoundingClientRect().bottom;const nx=[...b.children].find(c=>!c.classList.contains('act')&&c.getBoundingClientRect().top>=last-1);return nx?Math.round(nx.getBoundingClientRect().top-last):0});
 return {n:R.length,min:Math.min(...hs),max:Math.max(...hs),clip,gap:Math.max(0,...gaps),ov:document.documentElement.scrollWidth<=innerWidth+2}}"""
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(640,900,'좁은 PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate(SEED);pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(900)
    for st in('접힘','용기 펼침'):
      if st=='용기 펼침':pg.evaluate("()=>document.querySelectorAll('#actGroups details.bv180').forEach(d=>d.open=true)");pg.wait_for_timeout(300)
      r=pg.evaluate(M);print(tag,st,r)
      ok(r['n']>=15 and r['max']-r['min']<=1,tag+' '+st+': 모든 칸 타일 높이 같음',(r['min'],r['max']))
      ok(r['max']<=100,tag+' '+st+': 타일이 📌 자주 쓰는 크기(≤100px)',r['max'])
      ok(not r['clip'],tag+' '+st+': 점수 줄·체크가 타일 밖으로 안 잘림',r['clip'])
      ok(r['gap']<=40,tag+' '+st+': 마지막 타일과 ＋ 추가·용기 접기 사이 공백 짧음',r['gap'])
      ok(r['ov'],tag+' '+st+': 가로 넘침 없음')
    ok(not errs,tag+' 오류 없음',errs[:3]);b.close()
print('FAILS',len(F))
