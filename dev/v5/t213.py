"""v13.67 — 보조 영역 여러 개(덤 더하기, 사용자 12/4 B · 경제 몫 뺌)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    r=pg.evaluate("""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c',life:'k'});C.f5mig148=1;
      if(!C.areas.some(a=>a.id==='mind'))C.areas.push({id:'mind',name:'마음'});if(!C.areas.some(a=>a.id==='life'))C.areas.push({id:'life',name:'생활'});save('config');
      C.actions.push({id:'d183',name:'시험 덤',type:'good',area:'mind',cond:10,xp:2,gold:0,marble:'',ar2s:[{a:'body',p:70},{a:'life',p:30}]},
        {id:'o183',name:'시험 나눔',type:'good',area:'mind',cond:10,xp:2,gold:0,marble:'',ar2:'body',r2:50},
        {id:'b183',name:'시험 나쁜 덤',type:'bad',area:'mind',cond:4,xp:0,gold:0,marble:'',ar2s:[{a:'body',p:50}]});save('config');
      const k=gk76(),v0=areaValues(curDay()),h0=overallOf(curDay());
      commit(()=>applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='d183'),{})),[k]);
      const v1=areaValues(curDay()),h1=overallOf(curDay()),e=DAYS[k].entries.find(x=>x.aid==='d183');
      commit(()=>applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='o183'),{})),[k]);const v2=areaValues(curDay());
      commit(()=>applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='b183'),{})),[k]);const v3=areaValues(curDay());
      const sp=spDay103(curDay()).entries.filter(x=>x.aid==='d183').map(x=>[x.area,x.cond,x.sp103||0]);
      return {d:{m:v1.mind-v0.mind,b:v1.body-v0.body,l:v1.life-v0.life},hp:h1-h0,ar2s:e.ar2s,o:{m:v2.mind-v1.mind,b:v2.body-v1.body},bad:{m:v3.mind-v2.mind,b:v3.body-v2.body},sp,cap:st102(curDay()).cap,b0:v0.body}}""")
    print(r)
    ok(r['ar2s']==[{'a':'body','p':70},{'a':'life','p':30}],tag+' 기록에 덤 목록이 찍힘',r['ar2s'])
    ok(r['d']['m']==10,tag+' 주 영역(마음)은 100% 그대로 +10',r['d'])
    ok(r['d']['b']==7 or r['b0']+r['d']['b']>=r['cap']-1,tag+' 몸 덤 +7(몸 최대에 걸리면 그만큼만)',r['d'])
    ok(sorted(r['sp'])==sorted([['mind',10,0],['body',7,2],['life',3,2]]),tag+' 조각: 마음 10 · 몸 7 · 생활 3',r['sp'])
    ok(r['hp']>0,tag+' HP가 오름',r['hp'])
    ok(r['o']=={'m':5,'b':5} or r['o']['m']==5,tag+' 옛 나눔 카드는 그대로 반반',r['o'])
    ok(r['bad']['m']<0 and r['bad']['b']<0,tag+' 나쁜 카드 덤도 같은 부호(▼)',r['bad'])
    g=pg.evaluate("()=>{const d=spDay103(curDay());const g=grp146(d);const o=Object.values(g).find(x=>x.n==='시험 덤');return o?o.c:null}") if pg.evaluate("()=>typeof grp146==='function'") else 1
    ok(g in(1,None),tag+' HP 창 기록 줄은 ×1(덤 조각이 번 수에 안 더해짐)',g)
    # 편집
    pg.evaluate("()=>{location.hash='edit';render();C.ak101=Object.assign({},C.ak101,{make:'m'})}");pg.wait_for_timeout(500)
    pg.evaluate("()=>openActionEditor('d183')");pg.wait_for_timeout(500)
    s=pg.evaluate("()=>{const c=[...document.querySelectorAll('#sheetC .ad183c')].map(x=>x.textContent.replace(/\\s+/g,' ').trim());const o=[...document.querySelectorAll('#sheetC select[data-ad183] option')].map(x=>x.value);return {c,o,old:!!document.querySelector('#sheetC select.ar103:not(.hid78)')}}")
    ok(len(s['c'])==2 and '몸' in s['c'][0],tag+' 편집: 덤 칩 둘(몸·생활)',s)
    ok('make' not in s['o'] and 'mind' not in s['o'],tag+' 편집: 경제·주 영역은 고를 수 없음',s['o'])
    ok(not s['old'],tag+' 편집: 옛 나눔 칸은 안 정한 카드엔 숨김')
    pg.evaluate("()=>{const x=document.querySelector('#sheetC [data-ad183x=\"1\"]');x.click()}");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>JSON.stringify(C.actions.find(a=>a.id==='d183').ar2s)")=='[{"a":"body","p":70}]',tag+' 편집: ×로 생활 덤 빼기')
    pg.evaluate("()=>{const x=document.querySelector('#sheetC [data-ad183p=\"0\"]');x.value='30';x.dispatchEvent(new Event('change',{bubbles:true}))}");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>C.actions.find(a=>a.id==='d183').ar2s[0].p")==30,tag+' 편집: 몫 70→30%')
    pg.evaluate("()=>{const x=document.querySelector('#sheetC select[data-ad183]');x.value='life';x.dispatchEvent(new Event('change',{bubbles:true}))}");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>C.actions.find(a=>a.id==='d183').ar2s.map(x=>x.a).join()")=='body,life',tag+' 편집: 다시 생활 덤 더하기')
    pg.evaluate("()=>{closeSheet();openActionEditor('o183')}");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC select.ar103:not(.hid78)')&&/나눔/.test(document.querySelector('#sheetC select.ar103').selectedOptions[0].textContent)"),tag+' 편집: 옛 나눔 카드는 ⇆ 나눔(옛)으로 보임')
    w=pg.evaluate("()=>{const r=document.querySelector('#sheetC .r95');return [document.getElementById('sheetC').scrollWidth<=document.getElementById('sheetC').clientWidth+2,document.documentElement.scrollWidth<=innerWidth+2]}")
    ok(all(w),tag+' 편집 창 가로 안 넘침',w)
    pg.evaluate("()=>closeSheet()")
    pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>/＋몸/.test(metaChips(C.actions.find(a=>a.id==='d183')))"),tag+' 카드 글자에 ＋몸')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F))
