"""v13.259 — 카드 세부 옵션 기본 옵션(a.dv): 기록 창 미리 선택 · 편집 창 고르기"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for vp in [(390,844),(1280,900)]:
    b,pg=run(pw,vp=vp) if 'vp' in run.__code__.co_varnames else run(pw)
    try:pg.set_viewport_size({'width':vp[0],'height':vp[1]})
    except Exception:pass
    tag='폰' if vp[0]<600 else 'PC'
    r=pg.evaluate("""()=>{const o={};
      const a={id:'t382',name:'샤워382',type:'good',area:C.areas[0].id,xp:10,cond:5,gold:0,opts:[{id:'o1',name:'아침',xp:10},{id:'o2',name:'밤',xp:20},{id:'o3',name:'시간대',xp:30,from:0,to:0.01}]};
      C.actions.push(a);
      o.none=(pickVariant(a)||{}).id||null;
      a.dv='o2';o.dv=(pickVariant(a)||{}).id;
      a.dv='zz';o.bad=(pickVariant(a)||{}).id||null;
      a.dv='o2';
      doAction(a);o.sheet=sheetCtx&&sheetCtx.vid;
      closeSheet();
      const e=actEntry(a,{vid:(pickVariant(a)||{}).id});o.xp=e.xp;
      return o}""")
    ok(r['none'] is None,tag+' 기본 없으면 그대로 null',r)
    ok(r['dv']=='o2',tag+' 기본 옵션 고름',r)
    ok(r['bad'] is None,tag+' 없는 옵션 id는 무시',r)
    ok(r['sheet']=='o2',tag+' 기록 창에서 미리 선택됨',r)
    ok(r['xp']==20,tag+' 창 없이 기록돼도 기본 옵션 점수',r)
    r2=pg.evaluate("""async()=>{const o={};const a=C.actions.find(x=>x.id==='t382');delete a.dv;
      openActionEditor('t382');await new Promise(r=>setTimeout(r,300));
      const s=document.querySelector('[data-dv284]');o.has=!!s;o.n=s&&s.options.length;
      if(s){s.value='o1';s.dispatchEvent(new Event('change',{bubbles:true}))}
      o.dv=a.dv;return o}""")
    ok(r2['has'] and r2['n']==4,tag+' 편집 창 기본 옵션 고르기 칸',r2)
    ok(r2['dv']=='o1',tag+' 고르면 a.dv 저장',r2)
    r3=pg.evaluate("""async()=>{const a=C.actions.find(x=>x.id==='t382');a.opts=a.opts.slice(0,1);a.dv='o1';document.querySelector('#sheetC [data-aeo]').dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,300));
      return !!document.querySelector('[data-dv284]')}""")
    ok(r3==False,tag+' 옵션 1개면 칸 없음')
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,tag+' 오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
