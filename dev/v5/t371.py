# v13.246 카드 우클릭 메뉴 정리(B안)·기록하기 영역 중복 빼기·↻ 단추 숨김 — 폰·PC, 13개 스킨
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x:pg.evaluate(x)
MENU="()=>{const a=C.actions.find(z=>z.name===arguments[0]);}"
def menu(pg,name):
  J(pg,f"()=>{{const a=C.actions.find(z=>z.name==='{name}');actMenu61(a,40,40)}}");pg.wait_for_timeout(150)
  return J(pg,"()=>[...document.querySelectorAll('#m61 button:not(.chipbtn)')].map(e=>(e.disabled?'(꺼짐)':'')+e.innerText.replace(/\\s+/g,' ').trim())")
for W,H,want in((390,844,1),(1400,900,2)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(300);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(900)
    it=menu(pg,'스트레칭');print(it)
    ok(not any('편집 목록' in x for x in it),f'[{W}] 메뉴에 편집 목록에서 보기 없음')
    ok(sum(1 for x in it if x.startswith('↻') or x.startswith('☑') or x.startswith('⏱'))==1 and any('반복·일퀘·루틴' in x for x in it),f'[{W}] 반복·일퀘·루틴 한 줄',it)
    ok(len(it)<=11,f'[{W}] 메뉴 줄 ≤11 (칩 접힘 제외)',len(it))
    ok(J(pg,"()=>{const d=document.querySelector('#m61 .m279d');return !!d&&!d.open&&d.querySelectorAll('[data-m61dopa]').length>=6}"),f'[{W}] 도파민 코스 접힘')
    # 도파민 펼치고 칩 누르면 설정됨
    pg.click('#m61 .m279d summary');pg.wait_for_timeout(150)
    ok(J(pg,"()=>document.querySelector('#m61 .m279d').open")and J(pg,"()=>{const r=document.getElementById('m61').getBoundingClientRect();return r.bottom<=innerHeight+1&&r.top>=0}"),f'[{W}] 펼쳐도 화면 안')
    d0=J(pg,"()=>C.actions.find(z=>z.name==='스트레칭').dopa||''")
    pg.click('#m61 .m279d [data-m61dopa$=":side"]') if J(pg,"()=>!!document.querySelector('#m61 .m279d [data-m61dopa$=\":side\"]')") else pg.click('#m61 .m279d [data-m61dopa]:not([data-m61dopa$=":"]) >> nth=1');pg.wait_for_timeout(300)
    d1=J(pg,"()=>C.actions.find(z=>z.name==='스트레칭').dopa||''");ok(d1!=d0,f'[{W}] 접힌 도파민 칩이 그대로 동작',(d0,d1))
    # 반복 한 줄 → 작은 메뉴 → 일퀘로
    J(pg,"()=>{const a=C.actions.find(z=>z.name==='스트레칭');actMenu61(a,40,40)}");pg.wait_for_timeout(120)
    J(pg,"()=>[...document.querySelectorAll('#m61 button')].find(e=>e.innerText.includes('반복·일퀘·루틴')).click()");pg.wait_for_timeout(200)
    sub=J(pg,"()=>[...document.querySelectorAll('#m61 button')].map(e=>e.innerText.replace(/\\s+/g,' ').trim())");print(sub)
    ok(len(sub)==3 and sub[0].startswith('↻') and sub[1].startswith('☑') and sub[2].startswith('⏱'),f'[{W}] 작은 메뉴 3개',sub)
    J(pg,"()=>[...document.querySelectorAll('#m61 button')][1].click()");pg.wait_for_timeout(400)
    ok(J(pg,"()=>{const t=habT(C.actions.find(z=>z.name==='스트레칭'));return !!(t&&t.quest)}"),f'[{W}] ☑ 일퀘로 동작')
    closepops(pg)
    # 나쁜 카드
    it=menu(pg,'술');ok(not any('꺼짐' in x for x in it) and not any(x.startswith(('↻','☑','⏱','⚔')) for x in it),f'[{W}] 나쁜 카드 꺼진 줄 없음',it)
    ok(any('합치기' in x for x in it) and any('지우기' in x for x in it) and any('편집' in x for x in it),f'[{W}] 나쁜 카드 핵심 줄 남음')
    # 용기 카드
    it=menu(pg,'지원서·이력서를 냈다');ok(any('반복·일퀘·루틴' in x for x in it) and any('용기 표시 끄기' in x for x in it),f'[{W}] 용기 카드 메뉴')
    J(pg,"()=>{const m=document.getElementById('m61');m&&(m.hidden=true)}")
    # 설명 창 아래 지우기 안 보임
    J(pg,"()=>{const a=C.actions.find(z=>z.name==='스트레칭');openInfo('act:'+a.id)}");pg.wait_for_timeout(300)
    ok(J(pg,"()=>{const b=document.querySelector('#pop [data-del=actions]');return !b||b.offsetParent===null}")and J(pg,"()=>!!document.querySelector('#pop [data-goedit=actions]')&&document.querySelector('#pop [data-goedit=actions]').offsetParent!==null"),f'[{W}] 설명 창: 지우기 숨김·목록에서 보기 남음')
    J(pg,"()=>{document.getElementById('popClose').click()}");pg.wait_for_timeout(150)
    # 영역 중복
    J(pg,"()=>{location.hash='#log';render()}");pg.wait_for_timeout(800)
    r=J(pg,"()=>{const G=document.getElementById('actGroups');const top=[...G.querySelectorAll('.now96w .act')].map(e=>e.dataset.info);const rest=[...G.querySelectorAll('.acts:not(.now96) > .act')].map(e=>e.dataset.info);const dup=top.filter(x=>rest.includes(x));return {top:top.length,dup:dup.length}}")
    ok(r['top']>=1 and r['dup']==0,f'[{W}] 지금 맞는 카드가 영역에 또 안 나옴',r)
    r=J(pg,"()=>{const G=document.getElementById('actGroups');return [...G.querySelectorAll('.ghead')].filter(h=>!h.closest('.now96w')&&h.nextElementSibling&&h.nextElementSibling.classList.contains('acts')).map(h=>[h.querySelector('.c')&&h.querySelector('.c').textContent.trim(),h.nextElementSibling.querySelectorAll(':scope > .act').length]).filter(p=>p[0]!=null&&p[0]!=p[1]).length}")
    ok(r==0,f'[{W}] 영역 머리 개수가 줄 수와 같음',r)
    # 접으면 카드가 영역에 돌아옴(사라지지 않음)
    J(pg,"()=>{document.querySelector('[data-gcollapse=now96]').click()}");pg.wait_for_timeout(500)
    r=J(pg,"()=>{const G=document.getElementById('actGroups');return {strip:G.querySelectorAll('.now96w .act').length,all:G.querySelectorAll('.acts .act').length}}")
    ok(r['strip']==0 and r['all']>=30,f'[{W}] 지금 맞는 카드를 접으면 영역에 그대로',r)
    J(pg,"()=>{document.querySelector('[data-gcollapse=now96]').click()}");pg.wait_for_timeout(500)
    # ↻ 단추 숨김·행 안 넘침
    r=J(pg,"()=>{const A=[...document.querySelectorAll('#actGroups .acts .act')].filter(e=>e.offsetParent);return {n:A.length,pin:A.filter(e=>{const p=e.querySelector('.pinb');return p&&p.offsetParent}).length,over:A.filter(e=>e.scrollWidth>e.clientWidth+1).length,sw:document.documentElement.scrollWidth}}")
    ok(r['n']>10 and r['pin']==0 and r['over']==0 and r['sw']<=W,f'[{W}] ↻ 단추 안 보임·가로 안 넘침',r)
    # 체크 누르면 기록 창
    J(pg,"()=>{document.querySelectorAll('#actGroups .chk[data-act]')[1].click()}");pg.wait_for_timeout(400)
    ok(pg.is_visible('[data-sheet=ok]') or J(pg,"()=>document.querySelectorAll('#actGroups .chk.on').length")>=1,f'[{W}] 체크 누르면 기록')
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
# 13개 스킨 × 폰·PC: 행 안 넘침·↻ 안 보임
for W,H in((390,844),(360,780),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(300);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(700)
    bad=[]
    for s in J(pg,"()=>SKINS.map(x=>x[0])"):
      J(pg,f"()=>{{C.ui.skin='{s}';C.ui.theme='light';save('config');if(typeof applySkin==='function')applySkin();render()}}");pg.wait_for_timeout(250)
      r=J(pg,"()=>{const A=[...document.querySelectorAll('#actGroups .acts .act')].filter(e=>e.offsetParent);return {n:A.length,pin:A.filter(e=>{const p=e.querySelector('.pinb');return p&&p.offsetParent}).length,over:A.filter(e=>e.scrollWidth>e.clientWidth+1).length,sw:document.documentElement.scrollWidth}}")
      if not(r['n']>10 and r['pin']==0 and r['over']==0 and r['sw']<=W):bad.append((s,r))
    ok(not bad,f'[{W}] 13개 스킨 행 정상',bad[:2] or None);b.close()
print('FAILS',len(F),F)
