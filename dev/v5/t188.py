"""v13.50 — 12/2 사용자 캡처: 기록하기 타일에서 '요즘 이 시간 ×n'·'오늘 차례' 글자가 오른쪽 칸을 넓혀 이름이 `운…`·`시…`로 눌리고 점수 칩과 겹침
 S1 폰 폭(411·390)·PC 폭 타일: `.why96`가 있는 타일도 이름 칸이 글자 없는 타일과 같은 폭(≥ 60px), 점수 칩과 안 겹침, 타일 밖으로 안 나감
 S2 `.why96`가 없는 타일은 높이 그대로(새 줄이 안 생김)
"""
from h61 import *
import json as J
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const ids=C.actions.filter(a=>a.type==='good'&&!a.link&&!a.once).slice(0,3).map(a=>a.id);const nm=nowMinutes();const hh=m=>String(Math.floor(((m%1440)+1440)%1440/60)).padStart(2,'0')+':'+String(((m%60)+60)%60).padStart(2,'0');
  for(let i=1;i<=5;i++){const k=addDays(gk76(),-i);DAYS[k]=DAYS[k]||{date:k,entries:[]};DAYS[k].entries=DAYS[k].entries||[];ids.forEach(id=>DAYS[k].entries.push({id:'s'+i+id,kind:'act',aid:id,t:hh(nm-10),xp:1,gold:0,cond:0,name:'x'}))}
  return JSON.stringify(ids)}"""
M="""()=>{const rect=x=>x.getBoundingClientRect(),out=[];document.querySelectorAll('#actGroups .act').forEach(el=>{const n=el.querySelector('.n'),s=el.querySelector('.mxs'),w=el.querySelector('.why96');if(!w)return;
  const a=s&&rect(s),c=rect(w),e=rect(el);out.push({n:n.textContent.trim().slice(0,8),nw:Math.round(rect(n).width),ov:!!(a&&!(a.right<=c.left+0.5||c.right<=a.left+0.5||a.bottom<=c.top+0.5||c.bottom<=a.top+0.5)),inside:c.right<=e.right+0.5&&c.left>=e.left-0.5&&c.bottom<=e.bottom+0.5})});
  const plain=[...document.querySelectorAll('#actGroups .act:not(:has(.why96))')].filter(e=>e.querySelector('.mxs')).slice(0,6).map(e=>Math.round(e.getBoundingClientRect().height));
  return JSON.stringify({out,plain,tile:document.getElementById('actGroups').classList.contains('t96')})}"""
with sync_playwright() as pw:
    for W,H in ((411,900),(390,844),(1400,900)):
        b,pg=run(pw,W=W,H=H);tag=f'[{W}] '
        pg.evaluate("()=>{location.hash='#log'}");pg.wait_for_timeout(400)
        pg.evaluate(SEED);pg.evaluate("()=>{renderLog()}");pg.wait_for_timeout(600)
        r=J.loads(pg.evaluate(M))
        ok(r['tile'] and len(r['out'])>=2,tag+'지금 맞는 카드 타일이 그려짐',len(r['out']))
        ok(all(x['nw']>=60 for x in r['out']),tag+'이름 칸이 안 눌림(≥60px)',[(x['n'],x['nw']) for x in r['out']])
        ok(not any(x['ov'] for x in r['out']),tag+'글자가 점수 칩과 안 겹침')
        ok(all(x['inside'] for x in r['out']),tag+'글자가 타일 안에 있음')
        if W==411:
            ok(len(set(r['plain']))<=3 and max(r['plain'])<=110,tag+'글자 없는 타일 높이는 그대로',r['plain'])
        b.close()
bad=[e for e in errs if 'PAGEERR' in e or ('CON' in e and 'favicon' not in e)]
ok(not bad,'오류 없음',bad[:3])
print('FAILS',len(F),F)
sys.exit(1 if F else 0)
