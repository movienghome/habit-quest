"""v13.78 — 시간표에서 끝낸(✓) 블록이 다른 블록과 겹쳐 가리던 것(나란히 세움) · 식사 메뉴 찾기 칸 한글 조합(칸이 다시 만들어지지 않음)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED_T="""()=>{C.dayStart=0;const k=dateKey();
 const a=newTask({title:'추천서 쓰기',due:k,time:'17:00',dur:420});a.dupok65=1;saveTask(a);
 const v=newTask({title:'Vesper',due:k,time:'18:00',dur:60});v.dupok65=1;saveTask(v);
 const m=newTask({title:'점심',due:k,time:'12:30',dur:40});m.id='ml80_'+k+'_l';m.ml80=1;m.ms80='l';m.md80=k;m.mt80='12:30';m.dupok65=1;saveTask(m);
 const w=newTask({title:'겹치는 일',due:k,time:'12:40',dur:60});w.dupok65=1;saveTask(w);
 return [a.id,v.id,m.id,w.id]}"""
SEED_M=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'t224.py'),encoding='utf-8').read().split('SEED="""')[1].split('"""')[0]
BL="""()=>[...document.querySelectorAll('#calPane .tgcol.today > .blk')].map(b=>({id:b.dataset.ctask,done:b.classList.contains('done'),l:b.style.left,w:b.style.width,t:parseFloat(b.style.top),h:parseFloat(b.style.height)}))"""
def overlap(bs):
  # 보이는 자리가 겹치는 두 블록이 가로로도 겹치면 안 됨 — left=calc(n% + 1px)·width=calc(m% - 3px)에서 숫자만 뽑아 비교
  import re
  def xr(b):
    l=float(re.search(r'calc\(([\d.]+)%',b['l']).group(1)) if 'calc' in b['l'] else 0.0
    w=float(re.search(r'calc\(([\d.]+)%',b['w']).group(1));return l,l+w
  bad=[]
  for i,a in enumerate(bs):
    for c in bs[i+1:]:
      if a['t']<c['t']+c['h'] and c['t']<a['t']+a['h']:
        (a0,a1),(c0,c1)=xr(a),xr(c)
        if a0<c1-0.01 and c0<a1-0.01:bad.append((a['id'],c['id']))
  return bad
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,844,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear();J=pg.evaluate
    ids=J(SEED_T);J("()=>{location.hash='cal'}");pg.wait_for_timeout(700);J("()=>{C.ui.cal.mode='3day';render()}");pg.wait_for_timeout(900)
    bs=J(BL);ok(len(bs)==4 and not overlap(bs),tag+' 안 끝낸 블록 넷이 겹치지 않음',overlap(bs))
    for n,i in(('추천서',0),('점심',2)):
      pg.evaluate("(id)=>{completeTask(TASKS[id]);render()}",ids[i]);pg.wait_for_timeout(900);closepops(pg)
    bs=J(BL)
    ok(any(x['done'] for x in bs),tag+' ✓ 끝낸 블록이 그려짐',[x['id'] for x in bs if x['done']])
    ok(len(bs)>=4,tag+' 블록 개수 그대로(안 사라짐)',len(bs))
    ok(not overlap(bs),tag+' 끝낸 블록도 겹치는 시간엔 나란히(가로로 안 겹침)',overlap(bs))
    # 겹치지 않는 블록은 폭 그대로
    solo=[x for x in bs if x['id']==ids[1]]
    ok(solo and 'calc(' in solo[0]['w'],tag+' 겹침 하나 더 있어도 계산이 끝까지 돎')
    ok(not [e for e in errs if 'PAGEERR' in e],tag+' 오류 없음',errs[:2])
    # 식사 메뉴 찾기 한글
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(500);J(SEED_M);pg.wait_for_timeout(700)
    pg.click('#meal141 [data-m190a=l]');pg.wait_for_timeout(400)
    pg.click('#meal141 .pk190 [data-pkc=main]');pg.wait_for_timeout(200);pg.evaluate("()=>{window.__q0=document.querySelector('#meal141 .pk190 [data-pkq]')}");pg.click('#meal141 .pk190 [data-pkq]')
    cdp=pg.context.new_cdp_session(pg)
    for s in ['ㅁ','모','모ㅇ','모아','모아ㅆ','모아쓰','모아쓰ㄱ','모아쓰기']:
      cdp.send('Input.imeSetComposition',{'text':s,'selectionStart':len(s),'selectionEnd':len(s)});pg.wait_for_timeout(60)
      pg.evaluate("()=>window.__q0.dispatchEvent(new InputEvent('input',{bubbles:true,composed:true,isComposing:true}))");pg.wait_for_timeout(60)
      if not J("()=>window.__q0.isConnected"):break
    ok(J("()=>window.__q0.isConnected&&document.activeElement===window.__q0"),tag+' 조합 중에도 찾기 칸이 그대로(다시 안 만들어짐)')
    cdp.send('Input.insertText',{'text':'모아쓰기'});pg.wait_for_timeout(200)
    ok(J("()=>document.querySelector('#meal141 .pk190 [data-pkq]').value")=='모아쓰기',tag+' 모아쓰기 글자가 그대로')
    ok('모아쓰기' in (J("()=>{const a=document.querySelector('#meal141 .pk190 .pif .add');return a?a.textContent:''}")),tag+' ＋ 새 메뉴 단추가 글자를 따라감')
    pg.keyboard.press('Control+A');pg.keyboard.type('두부');pg.wait_for_timeout(250)
    ok(J("()=>window.__q0.isConnected")and J("()=>[...document.querySelectorAll('#meal141 .pk190 .pif [data-pki],#meal141 .pk190 .pif [data-pkn]')].some(b=>(b.dataset.pki||b.dataset.pkn)==='두부조림')"),tag+' 일반 글자 찾기도 칸 그대로 + 목록 걸러짐')
    ok(not [e for e in errs if 'PAGEERR' in e],tag+' 오류 없음 2',errs[:2])
    b.close()
print('\nFAILS',len(F));[print(' -',m) for m in F]
