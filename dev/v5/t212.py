"""v13.66 — 12/4 사용자 답: 생활 막대 ⏳밀린 수 · 옵션 용기 · 📏 하루 합계 · 카드 정리 한 번(C.mig182)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const P=[
 {id:'s_late',name:'미뤄 온 연락을 했다',type:'good',area:'mind',cond:4,xp:10,gold:0,marble:'',brave:'m'},
 {id:'s_rep',name:'연락 답장',type:'good',area:'mind',cond:2,xp:3,gold:0,marble:''},
 {id:'s_fan',name:'선풍기 청소',type:'good',area:'life',cond:1,xp:3,gold:0,marble:''},
 {id:'s_home',name:'집 청소',type:'good',area:'life',cond:2,xp:5,gold:0,marble:''},
 {id:'s_pod',name:'팟캐스트 작업',type:'good',area:'make',cond:0,xp:8,gold:0,marble:''},
 {id:'s_feed',name:'피드·쇼츠',type:'bad',area:'mind',cond:10,xp:0,gold:0,marble:'',unit152:'분',opts:[
   {id:'f0',name:'30분 미만',cond:3,tp:'bad',q:{lo:0,hi:30}},{id:'f1',name:'30분~1시간',cond:6,tp:'bad',q:{lo:30,hi:60}},
   {id:'f2',name:'1~2시간',cond:10,tp:'bad',q:{lo:60,hi:120}},{id:'f3',name:'2~3시간',cond:15,tp:'bad',q:{lo:120,hi:180}}]}];
 P.forEach(a=>{C.actions=C.actions.filter(x=>x.id!==a.id);C.actions.push(a)});delete C.mig182;save('config');return mig182()}"""
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    n=pg.evaluate(SEED);pg.wait_for_timeout(300)
    ok(n>=4,tag+' ③ 정리 4건(피드 합계·연락·선풍기·팟캐스트)',n)
    r=pg.evaluate("""()=>{const A=id=>C.actions.find(a=>a.id===id);const T=A('mg182ct'),H=A('mg182fn');
      return {ct:!!T&&!T.doneAt,ctOpt:T&&(T.opts||[]).map(o=>[o.name,o.brave||'']),late:A('s_late').mg,rep:A('s_rep').mg,fn:!!H,fan:A('s_fan').mg,pod:A('s_pod').area,feed:A('s_feed').sum182}}""")
    ok(r['ct'] and r['late']=='mg182ct' and r['rep']=='mg182ct' and pg.evaluate("()=>!C.actions.some(a=>!a.doneAt&&!a.mg&&/미뤄 온 연락/.test(a.name))"),tag+' ③ 미뤄 온 연락 + 연락 답장 → 한 카드(정해진 id)',r)
    ok(any(b in('m','s') and '미뤄' in nm for nm,b in r['ctOpt']) and all(not b for nm,b in r['ctOpt'] if '미뤄' not in nm),tag+' ③ 용기는 미뤄 온 연락 옵션에만',r['ctOpt'])
    ok(r['fn'] and r['fan']=='mg182fn',tag+' ③ 선풍기 청소 → 집 청소',r)
    ok(r['pod']=='life' and r['feed']==1,tag+' ③ 팟캐스트 작업 → 생활 · 피드·쇼츠 하루 합계 켬',r)
    ok(pg.evaluate("()=>{const n=C.actions.length;delete C.mig182;const k=mig182();return [k,C.actions.length===n]}")==[0,True],tag+' ③ 다시 돌아도 아무것도 안 바꿈(이미 됨)')
    # ① 옵션 용기
    e=pg.evaluate("""()=>{const T=C.actions.find(a=>a.id==='mg182ct'),o=T.opts.find(x=>/미뤄/.test(x.name)),o2=T.opts.find(x=>!/미뤄/.test(x.name));
      const a=actEntry(T,{vid:o.id}),b=actEntry(T,{vid:o2.id});return {a:[a.brave,a.pts,a.xp],b:[!!b.brave,b.xp]}}""")
    ok(e['a'][0]==1 and e['a'][1]>=1 and e['a'][2]>=10 and e['b']==[False,3],tag+' ① 용기 옵션으로 적으면 용기 기록, 다른 옵션은 아님',e)
    # ② 하루 합계
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(300)
    s=pg.evaluate("""()=>{const a=C.actions.find(x=>x.id==='s_feed'),k=gk76(),ad=q=>commit(()=>applyEntry(DAYS[k]||curDay(),actEntry(a,{q152:q})),[k]);
      const L=()=>(DAYS[k].entries||[]).filter(e=>e.aid==='s_feed');
      ad(20);const one=L().map(e=>[e.q152,e.vid,e.cond]);ad(50);const two=L().map(e=>[e.q152,e.vid,e.cond,e.sum182]);
      return {one,two}}""")
    ok(s['one']==[[20,'f0',-3]],tag+' ② 처음 20분 → 30분 미만',s['one'])
    ok(len(s['two'])==1 and s['two'][0][0]==70 and s['two'][0][1]=='f2' and s['two'][0][3]==2,tag+' ② 50분 더 → 한 줄 70분 · 1~2시간',s['two'])
    ok(s['two'][0][2]<=-10,tag+' ② 점수도 합계 범위(−10 이상 감점)',s['two'][0][2])
    u=pg.evaluate("""()=>{const k=gk76(),e=DAYS[k].entries.find(e=>e.aid==='s_feed');removeEntry(k,e.id);return DAYS[k].entries.filter(e=>e.aid==='s_feed').map(e=>[e.q152,e.vid])}""")
    pg.wait_for_timeout(300)
    ok(u==[[20,'f0']],tag+' ② 합친 줄을 되돌리면 앞 기록(20분)이 돌아옴',u)
    # 편집 UI
    pg.evaluate("()=>{closeSheet&&closeSheet();location.hash='edit';render()}");pg.wait_for_timeout(500)
    pg.evaluate("()=>openActionEditor('mg182ct')");pg.wait_for_timeout(500)
    i=pg.evaluate("()=>{const T=C.actions.find(a=>a.id==='mg182ct');return T.opts.findIndex(x=>/미뤄/.test(x.name))}")
    ok(pg.evaluate("(i)=>{const b=document.querySelector('#sheetC [data-cr150=\"'+i+'\"]');return !!b&&/⚔/.test(b.textContent)}",i),tag+' 편집: 용기 옵션의 `기준` 단추에 ⚔')
    pg.evaluate("(i)=>document.querySelector('#sheetC [data-cr150=\"'+i+'\"]').click()",i);pg.wait_for_timeout(300)
    ok(pg.evaluate("(i)=>!!document.querySelector('#sheetC [data-cr150p=\"'+i+'\"] .ob182r [aria-pressed=true]')",i),tag+' 편집: 기준 팝오버에 ⚔ 줄(지금 크기 눌림)')
    pg.evaluate("(i)=>document.querySelector('#sheetC [data-ob182=\"'+i+':\"]').click()",i);pg.wait_for_timeout(300)
    ok(pg.evaluate("(i)=>!C.actions.find(a=>a.id==='mg182ct').opts[i].brave",i),tag+' 편집: `아님`을 누르면 용기 뺌')
    pg.evaluate("()=>{closeSheet();openActionEditor('s_feed')}");pg.wait_for_timeout(500)
    pg.evaluate("()=>document.querySelector('#sheetC [data-cr150=\"0\"]').click()");pg.wait_for_timeout(300)
    c=pg.evaluate("()=>{const x=document.querySelector('#sheetC [data-cr150p=\"0\"] [data-sm182]');return x?x.checked:null}")
    ok(c is True,tag+' 편집: 📏 카드 기준 팝오버에 ☑ 하루 합계',c)
    ok(pg.evaluate("()=>!document.querySelector('#sheetC [data-cr150p=\"0\"] .ob182r')"),tag+' 편집: 나쁨 옵션엔 ⚔ 줄 없음')
    pg.evaluate("()=>{const x=document.querySelector('#sheetC [data-sm182]');x.click()}");pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!C.actions.find(a=>a.id==='s_feed').sum182"),tag+' 편집: 체크를 끄면 하루 합계 꺼짐')
    ok(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2&&document.getElementById('sheetC').scrollWidth<=document.getElementById('sheetC').clientWidth+2"),tag+' 편집 창 가로 안 넘침')
    pg.evaluate("()=>closeSheet()")
    # ⑤ 생활 막대
    pg.evaluate("""()=>{const t=newTask({title:'시험 밀린 관리',due:addDays(midKey68(),-3),list:'inbox'});t.rep={f:'d',n:7};saveTask(t);try{careOn77&&careOn77(t)}catch(e){}location.hash='home';render()}""");pg.wait_for_timeout(600)
    v=pg.evaluate("()=>{const k=document.querySelector('#areaBars .k148 .num');return k?k.textContent:null}")
    ok(v is not None and v.startswith('⏳') and v[1:].isdigit(),tag+' ⑤ 생활 막대 숫자 = ⏳밀린 수',v)
    ok(pg.evaluate("()=>{const c=care148(),k=document.querySelector('#areaBars .k148 .num');return k.textContent==='⏳'+c.late.length}"),tag+' ⑤ 숫자 = 밀린 관리 수와 같음')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F))
