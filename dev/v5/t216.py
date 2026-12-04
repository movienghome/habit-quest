"""v13.69 — 기록하기 카드 타일(같은 높이·영역 줄·보조 옅게) + 한 번짜리 카드 영역·점수 고치기(C.mig186, 사용자 12/4)"""
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c',life:'k',money:'m'});C.f5mig148=1;
 const A=(id,n)=>{if(!C.areas.some(a=>a.id===id))C.areas.push({id,name:n})};A('mind','마음');A('life','생활');A('money','경제');
 C.actions=C.actions.filter(a=>!a.sl152&&!/시나리오|산책|걷기|집 청소|충동구매|피드|걱정|술|과음|운동/.test(a.name));
 const L=[
  {id:'p1',name:'수면 시간',type:'good',area:'body',cond:0,xp:0,gold:0,sl152:1,opts:[{id:'a',name:'8시간 이상',tp:'good',cond:12,xp:0,gold:0},{id:'b',name:'6시간 미만',tp:'bad',cond:20,xp:0,gold:0}]},
  {id:'p2',name:'피드·쇼츠',type:'bad',area:'mind',cond:-12,xp:0,gold:0},
  {id:'p3',name:'폭식/야식 충동을 참았다',type:'good',area:'body',cond:3,xp:8,gold:3,ar2:'mind',r2:30},
  {id:'p3b',name:'야식',type:'bad',area:'body',cond:-8,xp:0,gold:0},
  {id:'p4',name:'절약했다',type:'good',area:'money',cond:0,xp:3,gold:8},
  {id:'p5',name:'운동',type:'good',area:'body',cond:10,xp:10,gold:5,ar2:'mind',r2:50},
  {id:'p6',name:'무지출 데이',type:'good',area:'money',cond:1,xp:6,gold:15},
  {id:'p7',name:'가계부 기록',type:'good',area:'money',cond:2,xp:7,gold:8,ar2s:[{a:'mind',p:30}]},
  {id:'p8',name:'충동구매',type:'bad',area:'money',cond:-8,xp:0,gold:0,opts:[{id:'a',name:'참았다',tp:'good',cond:2,xp:0,gold:0},{id:'b',name:'샀다',tp:'bad',cond:8,xp:0,gold:0}]},
  {id:'p9',name:'시나리오 25분 집필',type:'good',area:'make',cond:6,xp:20,gold:5},
  {id:'p10',name:'술',type:'bad',area:'body',cond:-20,xp:0,gold:0},
  {id:'p11',name:'30분 이상 걷기',type:'good',area:'body',cond:5,xp:8,gold:2},
  {id:'p12',name:'산책',type:'good',area:'mind',cond:4,xp:3,gold:0},
  {id:'p13',name:'밤에 걱정·뉴스 붙잡기',type:'bad',area:'mind',cond:-10,xp:0,gold:0}];
 L.forEach(a=>{a.marble='';C.actions.push(a)});C.pin133=['p1','p2','p3','p4','p5','p6','p7','p8','p9'];C.tile96=1;delete C.mig186;save('config');
 const n=mig186();const g=id=>C.actions.find(a=>a.id===id);
 const ys=g('mg186ys');
 return {n,d:C.mig186.d,sl:g('p1').ar2s,run:[g('p5').ar2s,g('p5').ar2||null],ys:ys&&{name:ys.name,opts:ys.opts.map(o=>[o.name,o.tp,o.cond]),ar2s:ys.ar2s,ar2:ys.ar2||null},
   hid:[!!g('p3').mg,!!g('p3b').mg],pin:C.pin133.includes('mg186ys'),sav:[g('p4').cond,g('p4').ar2s],nsd:[g('p6').cond,g('p6').ar2s],
   imp:[g('p8').ar2s,g('p8').opts.map(o=>o.gold)],feed:g('p2').ar2s,sc:g('p9').ar2s,sul:g('p10').ar2s,walk:g('p11').ar2s,str:g('p12').ar2s,news:g('p13').ar2s,again:mig186()}}"""
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    r=pg.evaluate(SEED);print(json.dumps(r,ensure_ascii=False)[:900])
    ok(r['sl']==[{'a':'mind','p':50}],tag+' 수면 시간 +마음 50%',r['sl'])
    ok(r['run'][0]==[{'a':'mind','p':50}] and r['run'][1] is None,tag+' 운동 옛 나눔 → 덤(몫 그대로)',r['run'])
    ok(r['ys'] and r['ys']['name']=='폭식/야식' and r['hid']==[True,True] and r['pin'],tag+' 폭식/야식 합침·옛 카드 숨김·📌 이어짐',r['ys'])
    ok(r['ys'] and any(o[1]=='good' and o[2]==5 for o in r['ys']['opts']) and any(o[1]=='bad' for o in r['ys']['opts']),tag+' 합친 카드 ▲참음 🔋5 · ▼ 있음',r['ys'] and r['ys']['opts'])
    ok(r['ys'] and r['ys']['ar2s']==[{'a':'mind','p':30}] and not r['ys']['ar2'],tag+' 합친 카드 마음 덤 30%(옛 나눔 없음)',r['ys'])
    ok(r['sav']==[2,[{'a':'mind','p':30}]],tag+' 절약했다 🔋2 · 마음 30%',r['sav'])
    ok(r['nsd']==[2,[{'a':'mind','p':30}]],tag+' 무지출 데이 🔋2 · 마음 30%',r['nsd'])
    ok(r['imp'][0]==[{'a':'mind','p':30}] and r['imp'][1]==[0,20],tag+' 충동구매 마음 30% · ▼샀다 💰20',r['imp'])
    ok(r['feed']==[{'a':'body','p':20}] and r['news']==[{'a':'body','p':20}],tag+' 피드·쇼츠·걱정 +몸 20%')
    ok(r['sc']==[{'a':'mind','p':30}] and r['sul']==[{'a':'mind','p':50}] and r['walk']==[{'a':'mind','p':30}] and r['str']==[{'a':'body','p':30}],tag+' 시나리오·술·걷기·산책')
    ok(r['again']==0,tag+' 한 번만 돎')
    # 점수: 충동구매 샀다 → 골드 −20, 마음 덤
    s=pg.evaluate("""()=>{const a=C.actions.find(x=>x.id==='p8');const e=actEntry(a,{vid:'b'});const g0=e.gold,c0=e.cond;const k=gk76(),v0=areaValues(curDay());commit(()=>applyEntry(curDay(),e),[k]);const v1=areaValues(curDay());return [g0,c0,v1.mind-v0.mind]}""")
    ok(s[0]==-20 and s[1]<0 and s[2]<0,tag+' 충동구매 샀다: 💰−20 · 마음도 깎임',s)
    # 타일
    pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(900)
    t=pg.evaluate("""()=>{const R=[...document.querySelectorAll('#actGroups .pin133 .act')];const hs=R.map(r=>Math.round(r.getBoundingClientRect().height));
      const run=R.find(r=>/운동/.test(r.querySelector('.n').textContent))||R.find(r=>r.querySelector('.ar103g'));const w=run&&run.querySelector('.ar186');
      const sl=R.find(r=>/수면 시간/.test(r.querySelector('.n').textContent));
      const st=g=>g?{fw:getComputedStyle(g).fontWeight,fs:parseFloat(getComputedStyle(g).fontSize),bw:getComputedStyle(g).borderTopWidth}:null;
      return {n:R.length,hs,w:w?w.textContent:null,main:st(w&&w.querySelector('.ar180')),sub:st(w&&w.querySelector('.ar103g')),sl:sl&&sl.querySelector('.ar186')&&sl.querySelector('.ar186').textContent,
        ov:document.documentElement.scrollWidth<=innerWidth+2}}""")
    print(t)
    ok(t['n']>=8 and max(t['hs'])-min(t['hs'])<=2,tag+' 📌 타일 높이가 모두 같음',t['hs'])
    ok(t['w'] and '+마음' in t['w'],tag+' 영역 줄에 주 영역 + 보조 글자',t['w'])
    ok(t['main'] and t['sub'] and int(t['main']['fw'])>=700 and t['sub']['fs']<t['main']['fs'] and t['sub']['bw']=='0px',tag+' 주 영역이 더 크고 굵음 · 보조는 테두리 없음',[t['main'],t['sub']])
    ok(t['sl'] and '+마음' in t['sl'],tag+' 기준형 카드(수면 시간)도 보조 글자 보임',t['sl'])
    ok(t['ov'],tag+' 가로 안 넘침')
    y=pg.evaluate("""()=>{const r=document.querySelector('#actGroups .pin133 .act');const m=r.querySelector('.meta');m.insertAdjacentHTML('afterbegin','<span class="why96">요즘 이 시간 ×3</span>');deco186();const x=r.querySelector('.why96');return [x.textContent,x.title]}""")
    ok(y==['⏰×3','요즘 이 시간 ×3'],tag+' 요즘 이 시간 ×3 → ⏰×3',y)
    pg.wait_for_timeout(300)
    if W<500:
      pg.add_style_tag(content='#toast,.toast,[class*=boss]{display:none!important}');pg.wait_for_timeout(200);el=pg.query_selector('#actGroups .pin133');el.screenshot(path='/tmp/t216-폰.png')
    # 되돌리기
    u=pg.evaluate("()=>{undo186();const g=id=>C.actions.find(a=>a.id===id);return [g('p1').ar2s||null,g('p5').ar2,g('p4').cond,!!(g('p3').mg),!!(g('mg186ys')&&!g('mg186ys').doneAt)]}")
    ok(u[0] is None and u[1]=='mind' and u[2]==0 and not u[3] and not u[4],tag+' 되돌리기: 카드 값·합치기 원래대로',u)
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F))
