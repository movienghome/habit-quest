"""v13.61 — 오늘 한 일 관리 묶음(집 청소 · 관리 n개) · 생활 카드 🔋 숨김 · 막대 ✓n · 욕실 청소 머리 이음 · 경보 설명 창 '할 일 열기' (w174·w164)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SETUP="""()=>{
  C.ak101=Object.assign({},C.ak101,{life:'k'});C.f5mig148=1;C.mig174=1;
  if(!C.areas.some(a=>a.id==='life'))C.areas.push({id:'life',name:'생활'});
  const mkA=(name,xp,gold,cond)=>{const a=C.actions.find(x=>x.name===name)||{id:uid(),name,type:'good',area:'life',xp,gold,cond,opts:[]};a.area='life';a.type='good';a.xp=xp;a.gold=gold;a.cond=cond;a.opts=[];if(!C.actions.includes(a))C.actions.push(a);return a};
  const hc=mkA('집 청소',7,1,7),dw=mkA('설거지',2,1,2);
  const mk=(n,par)=>{const t=newTask({title:n,list:'inbox'});if(par)t.parent=par.id;careOn77(t,7);t.due=midKey68();saveTask(t);return t};
  const head=mk('집 청소');head.aid=hc.id;saveTask(head);
  const ks=['바닥 닦기','거울 닦기','싱크대'].map(n=>mk(n,head));
  const bh=mk('욕실 청소');const bk=['욕실 바닥','변기'].map(n=>mk(n,bh));
  window.__T={head:head.id,ks:ks.map(t=>t.id),bh:bh.id,bk:bk.map(t=>t.id),hc:hc.id,dw:dw.id};
  save('config');location.hash='home';render()}"""
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate(SETUP);pg.wait_for_timeout(800)
        # 욕실 청소 머리 이음(한 번짜리)
        pg.evaluate("()=>{C.mig174=0;delete C.mig174r;render()}");pg.wait_for_timeout(900)
        r=pg.evaluate("()=>({aid:TASKS[__T.bh].aid,hc:__T.hc,r:C.mig174r})")
        ok(r['aid']==r['hc'],f'[{w}] 욕실 청소 묶음 머리가 집 청소 카드에 이어짐',r)
        # 관리 3개(집 청소 머리 아래) + 욕실 2개(머리 이어서 상속) 끝내기
        pg.evaluate("()=>{[...__T.ks,...__T.bk].forEach(id=>completeTask(TASKS[id],{direct:true}));render()}");pg.wait_for_timeout(900)
        pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(700)
        n=pg.evaluate("()=>(DAYS[gk76()].entries||[]).filter(e=>e.tid).length")
        ok(n==5,f'[{w}] 관리 5개 기록이 생김',n)
        g=pg.evaluate("()=>[...document.querySelectorAll('#homeLog li.g174w')].map(x=>x.querySelector('.g174h').textContent.replace(/\\s+/g,' ').trim())")
        ok(len(g)==1 and '집 청소' in g[0] and '관리 5개' in g[0],f'[{w}] 홈 오늘 한 일에 `집 청소 · 관리 5개` 한 줄',g)
        vis=pg.evaluate("()=>[...document.querySelectorAll('#homeLog .g174l')].map(x=>!x.hidden)")
        ok(vis==[False],f'[{w}] 처음엔 접혀 있음',vis)
        pg.evaluate("()=>document.querySelector('#homeLog .g174h').click()");pg.wait_for_timeout(300)
        names=pg.evaluate("()=>[...document.querySelectorAll('#homeLog .g174l li')].map(x=>x.textContent)")
        ok(len(names)==5 and any('바닥 닦기' in x for x in names) and any('변기' in x for x in names),f'[{w}] 누르면 어떤 관리를 했는지 5줄로 펼쳐짐',[x[:20] for x in names])
        ok(not any(('생활 +' in x) for x in names),f'[{w}] 줄에 생활 컨디션 글자(생활 +7)가 없음')
        pg.evaluate("()=>document.querySelector('#homeLog .g174h').click()");pg.wait_for_timeout(200)
        ok(pg.evaluate("()=>document.querySelector('#homeLog .g174l').hidden"),f'[{w}] 다시 누르면 접힘')
        # 설거지 3번(카드만)
        pg.evaluate("()=>{const a=C.actions.find(x=>x.id===__T.dw);for(let i=0;i<3;i++){const day=curDay();const e=actEntry(a,{});commit(()=>applyEntry(day,e))}render()}");pg.wait_for_timeout(800)
        g2=pg.evaluate("()=>[...document.querySelectorAll('#homeLog li.g174w .g174h')].map(x=>x.textContent.replace(/\\s+/g,' ').trim())")
        ok(any('설거지' in x and '3번' in x for x in g2),f'[{w}] 설거지 카드 3번 → `설거지 · 3번`',g2)
        # 막대 ✓n
        bar=pg.evaluate("()=>{const x=document.querySelector('#areaBars .k148 .n174');return x?x.textContent:null}")
        ok(bar=='✓5',f'[{w}] 생활 막대 안 ✓5(오늘 끝낸 관리)',bar)
        ov=pg.evaluate("()=>{const b=document.getElementById('areaBars');return [b.scrollWidth,b.clientWidth]}")
        ok(ov[0]<=ov[1]+1,f'[{w}] 막대 줄이 가로로 안 넘침',ov)
        # 기록하기 탭 오늘 한 일도 묶임
        pg.evaluate("()=>{location.hash='log';render()}");pg.wait_for_timeout(800)
        g3=pg.evaluate("()=>document.querySelectorAll('#log li.g174w').length")
        ok(g3>=1,f'[{w}] 기록하기 탭 오늘 한 일도 묶임',g3)
        # 카드 타일에서 생활 카드 🔋 숨김
        tile=pg.evaluate("()=>{const a=[...document.querySelectorAll('#actGroups .act')].find(x=>/집 청소/.test(x.textContent));return a?a.textContent.replace(/\\s+/g,' '):null}")
        ok(tile is not None and '🔋' not in tile,f'[{w}] 생활 카드 타일에 🔋 글자가 없음',tile)
        # 경보 설명 창 '할 일 열기'
        r=pg.evaluate("""()=>{const id=__T.ks[0];sheetCtx={x164:1};openSheet(`<div class="sh"><h3>시험</h3></div><p><button type="button" class="btn sm" data-ctask="${id}">할 일 열기</button></p>`);
          document.querySelector('#sheet [data-ctask]').click();return id}""");pg.wait_for_timeout(600)
        st=pg.evaluate("()=>({task:sheetCtx&&sheetCtx.task,vis:!document.getElementById('sheet').hidden})")
        ok(st['task']==r and st['vis'],f'[{w}] 설명 창의 할 일 열기 단추가 그 할 일 상세를 엶',st)
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
