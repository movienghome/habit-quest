# v13.241 전반 검토 A안: 화면 오류 7건 + 틱틱 가져오기 삭제
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x:pg.evaluate(x)
for W,H in((390,844),(360,780),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(600);closepops(pg)
    J(pg,"()=>{C.ui.skin='cloud';save('config');render()}")
    if W<500:
      J(pg,"()=>{location.hash='#cal'}");pg.wait_for_timeout(900)
      r=J(pg,"""()=>{const t=e=>e?Math.round(e.getBoundingClientRect().top):-1;const m=document.getElementById('calModes');
        return [t(m),t(document.getElementById('calFilterBtn')),t(document.getElementById('calTrayBtn')),t(document.querySelector('.deck127b')),t(document.getElementById('cal62m')),
          Math.max(...[...m.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height)),document.documentElement.scrollWidth]}""")
      ok(abs(r[0]-r[3])<8 and abs(r[0]-r[4])<8 and abs(r[0]-r[1])<8,f'[{W}] A1 캘린더 보기 단추·⚲·▣·🧽·⋯가 한 줄',r)
      ok(r[5]<40 and r[6]<=W+2,f'[{W}] A1 보기 단추 글자 안 꺾임·가로 안 넘침',r[5:])
      J(pg,"()=>{location.hash='#journey'}");pg.wait_for_timeout(900)
      h=J(pg,"()=>Math.max(...[...document.querySelectorAll('[data-x58bk]')].filter(b=>b.offsetParent).map(b=>b.getBoundingClientRect().height))")
      ok(h<36,f'[{W}] A2 전투 기록 거르기 단추 한 줄',h)
    J(pg,"()=>{location.hash='#body'}");pg.wait_for_timeout(900)
    fs=J(pg,"()=>{const b=document.querySelector('.wg192');return b?[getComputedStyle(b).fontSize,b.className,b.textContent]:null}")
    ok(fs and fs[0]=='14px' and 'wg276e' in fs[1],f'[{W}] A3 목표 없음 정하기 글씨 14px',fs)
    fs2=J(pg,"()=>{C.weight.goal=70;render();const b=document.querySelector('.wg192');const r=b?[getComputedStyle(b).fontSize,b.textContent]:null;delete C.weight.goal;render();return r}")
    ok(fs2 and fs2[0]!='14px' and 'kg' in fs2[1],f'[{W}] A3 목표 있으면 큰 숫자 그대로',fs2)
    J(pg,"()=>{location.hash='#shop'}");pg.wait_for_timeout(900)
    st=J(pg,"()=>{const b=document.querySelector('[data-shop71]');if(!b)return null;const c=getComputedStyle(b),p=getComputedStyle(b.parentElement);return [c.borderTopWidth,p.borderTopLeftRadius,c.backgroundColor]}")
    ok(st and st[0]=='0px' and st[1].startswith('999'),f'[{W}] A4 상점 정렬 단추 알약 모양',st)
    J(pg,"()=>{location.hash='#guide'}");pg.wait_for_timeout(900)
    g=J(pg,"()=>{const G=document.getElementById('guideBody');const t=G.textContent;return {ver:G.querySelectorAll('details.acc').length,v84:/v8\\.4|지난 버전|지금 버전/.test(t),am:/아침 에너지를 골라요|아침 에너지\\(/.test(t),tt:/틱틱/.test(t),hp:/몸·마음\\) 막대 값의 평균/.test(t),plus:/맨 아래 ＋/.test(t),flow:!!document.querySelector('#g-flow')}}")
    ok(not g['v84'] and not g['am'] and not g['tt'] and g['hp'] and not g['plus'] and g['flow'],f'[{W}] A5 게임 방법 옛 글 없음·새 HP 설명',g)
    ok(g['ver']>=10,f'[{W}] A5 규칙 접이는 남음',g['ver'])
    J(pg,"()=>{location.hash='#log';ui.off=0;render()}");pg.wait_for_timeout(900)
    lb=J(pg,"()=>[...document.querySelectorAll('.d69p')].filter(e=>e.offsetParent).map(e=>e.textContent.trim().slice(0,6))")
    ok(lb and all(x.startswith('📅 날짜') for x in lb),f'[{W}] A6 기록하기 날짜 칩 이름 통일',lb)
    css=J(pg,"()=>[...document.querySelectorAll('style')].some(s=>s.textContent.includes('.lfb59::after,.c76h.f106::after'))")
    ok(css,f'[{W}] A7 터치 기기 누르는 영역 규칙',css)
    J(pg,"()=>{location.hash='#more'}");pg.wait_for_timeout(700)
    tt=J(pg,"()=>[!!document.getElementById('ttBox'),typeof ttImport,typeof parseCSV,/틱틱에서 가져오기/.test(document.body.innerText)]")
    ok(tt==[False,'undefined','undefined',False],f'[{W}] E2 틱틱 가져오기 칸·코드 없음',tt)
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear()
    b.close()
print('FAILS',len(F),F)
