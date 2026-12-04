"""v13.71 — 12/4 밤 기록할 때 전투 장면(w187): 장면·쫄따구/보스·전리품·콤보 합치기·반격·넘기기 · 전투 연출 크게/작게/끄기"""
import os,re
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SC="()=>{const e=document.getElementById('sc187');return e?{n:e.querySelector('.enm187').textContent,ln:e.querySelector('.ln187').textContent,cb:e.querySelector('.cb187').hidden?'':e.querySelector('.cb187').textContent,lt:[...e.querySelectorAll('.lt187')].map(x=>x.dataset.g).join('')}:null}"
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("""()=>{C.actions.push({id:'t217g',name:'시험 좋음',type:'good',area:'body',cond:5,xp:12,gold:4,marble:''},{id:'t217b',name:'시험 나쁨',type:'bad',area:'body',cond:-3,xp:0,gold:0,marble:''});save('config');location.hash='log';render()}""");pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>mode187()")=='big',tag+' 기본은 크게(장면)')
    pg.evaluate("()=>doAction(C.actions.find(a=>a.id==='t217g'),{direct:true})");pg.wait_for_timeout(1300)
    s=pg.evaluate(SC);ok(s and s['n']!='쫄따구' and '보스에게' in s['ln'],tag+' 습관 기록 → 보스 장면',s)
    ok(s and 'g' in s['lt'] and 'x' in s['lt'],tag+' 전리품 = 골드·XP',s)
    ok(pg.evaluate("()=>document.getElementById('bfx').hidden"),tag+' 옛 아래쪽 작은 전투 창은 안 뜸')
    pg.evaluate("()=>doAction(C.actions.find(a=>a.id==='t217g'),{direct:true})");pg.wait_for_timeout(300)
    s=pg.evaluate(SC);ok(pg.evaluate("()=>document.querySelectorAll('#sc187').length")==1 and s and '콤보 ×2' in s['cb'],tag+' 장면 중 또 기록 → 같은 장면에 콤보 ×2',s)
    pg.wait_for_timeout(4700)
    ok(pg.evaluate("()=>!document.getElementById('sc187')"),tag+' 이어서 해도 4.5초 안에 닫힘')
    ok(pg.evaluate("()=>document.querySelectorAll('.lf187').length")==0,tag+' 날아간 전리품 지워짐')
    # 할 일 → 쫄따구
    pg.evaluate("()=>{const t=addTaskFrom?null:null;}")
    tid=pg.evaluate("()=>{const id='t217t';TASKS[id]={id,title:'시험 할 일',status:0,due:midKey68(),list:(C.lists[0]||{}).id,created:Date.now()};save('t:'+id);return id}")
    pg.evaluate("(id)=>completeTask(TASKS[id],{direct:true})",tid);pg.wait_for_timeout(700);closepops(pg)
    s=pg.evaluate(SC);ok(s and s['n']=='쫄따구' and '처치' in s['ln'],tag+' 할 일 끝냄 → 쫄따구 처치',s)
    # 누르면 넘기기
    if s:
      pg.click('#sc187');pg.wait_for_timeout(400)
      ok(pg.evaluate("()=>!document.getElementById('sc187')"),tag+' 장면을 누르면 바로 넘김')
    pg.wait_for_timeout(800)
    # 나쁜 기록 → 반격
    pg.evaluate("()=>doAction(C.actions.find(a=>a.id==='t217b'),{direct:true})");pg.wait_for_timeout(900);closepops(pg)
    s=pg.evaluate(SC);ok(s and '반격' in s['ln'] and s['lt']=='',tag+' 나쁜 기록 → 보스 반격·전리품 없음',s)
    pg.wait_for_timeout(2600)
    # 설정
    pg.evaluate("()=>{location.hash='edit';ui.edit='screen';render()}");pg.wait_for_timeout(800)
    o=pg.evaluate("()=>{const s=document.querySelector('select[data-uiset=fx]');return s?[...s.options].map(x=>x.value+':'+x.textContent):null}")
    ok(o and len(o)==3 and o[0].startswith('big'),tag+' 설정 전투 연출 = 크게/작게/끄기',o)
    if o:
      pg.select_option('select[data-uiset=fx]','small');pg.wait_for_timeout(300)
      ok(pg.evaluate("()=>C.ui.fx186==='small'&&C.ui.fx===true&&mode187()==='small'"),tag+' 작게 고르면 저장')
      pg.evaluate("()=>{location.hash='log';render();window.__fl=0;new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('fl185'))__fl++}))).observe(document.body,{subtree:true,childList:true});doAction(C.actions.find(a=>a.id==='t217g'),{direct:true})}");pg.wait_for_timeout(400)
      ok(pg.evaluate("()=>!document.getElementById('sc187')&&__fl>0"),tag+' 작게 = 장면 없이 숫자만 날아감')
      pg.wait_for_timeout(1300)
      pg.evaluate("()=>{location.hash='edit';ui.edit='screen';render()}");pg.wait_for_timeout(600)
      pg.select_option('select[data-uiset=fx]','');pg.wait_for_timeout(300)
      ok(pg.evaluate("()=>C.ui.fx===false&&mode187()===''"),tag+' 끄기 저장')
      pg.evaluate("()=>{location.hash='log';render();__fl=0;doAction(C.actions.find(a=>a.id==='t217g'),{direct:true})}");pg.wait_for_timeout(500)
      ok(pg.evaluate("()=>!document.getElementById('sc187')&&__fl===0"),tag+' 끄기 = 아무 연출 없음')
    ok(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2"),tag+' 가로로 안 넘침')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F),F)
