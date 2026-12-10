"""v13.124 — 🧽 관리 구역에 항목 여러 개 한 번에 추가 (w220)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SETUP="""()=>{
  C.f5mig148=1;
  const mk=(n,par,d)=>{const t=newTask({title:n,list:'inbox'});if(par)t.parent=par.id;careOn77(t,d||7);t.due=midKey68();saveTask(t);return t};
  const bh=mk('욕실 청소');['변기','욕실 바닥'].forEach(n=>mk(n,bh,7));
  window.__T={bh:bh.id};
  save('config');location.hash='tasks';render()}"""
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate(SETUP);pg.wait_for_timeout(800)
        pg.evaluate("()=>document.querySelector('.chipbtn.h160[data-tsel=care]').click()");pg.wait_for_timeout(700)
        n=pg.evaluate("()=>document.querySelectorAll('.trow [data-b219]').length")
        ok(n==1,f'[{w}] 관리 목록 구역 줄에 ＋',n)
        nz=pg.evaluate("()=>document.querySelectorAll('.care76.bar [data-b219=new]').length")
        ok(nz==1,f'[{w}] 관리 맨 위 ＋ 새 구역',nz)
        pg.evaluate("()=>document.querySelector('.trow [data-b219]').click()");pg.wait_for_timeout(500)
        ok(pg.evaluate("()=>!!document.querySelector('#sheetC .b219')"),f'[{w}] ＋ 누르면 창이 열림')
        chips=pg.evaluate("()=>[...document.querySelectorAll('#b219R .chipbtn')].map(x=>[x.textContent.trim(),x.classList.contains('dis')])")
        ok(any(c[0].startswith('변기') and c[1] for c in chips) and any(c[0].startswith('세면대') and not c[1] for c in chips),f'[{w}] 추천 칩 — 이미 있는 변기는 흐림',chips[:4])
        pg.evaluate("()=>document.querySelector('#b219R [data-b219r=\"1\"]').click()");pg.wait_for_timeout(200)   # 세면대
        pg.evaluate("()=>document.querySelector('#b219R [data-b219r=\"3\"]').click()");pg.wait_for_timeout(200)   # 배수구 머리카락 3
        t=pg.evaluate("()=>document.getElementById('b219T').value")
        ok(t=='세면대\n배수구 머리카락 3' or t=='세면대\n배수구 머리카락 3'.strip(),f'[{w}] 칩이 입력 칸에 줄로 들어감',t)
        pg.fill('#b219T',t+'\n샤워부스 물때 14\n변기\n- 줄눈 30일마다')
        pg.wait_for_timeout(300)
        pv=pg.evaluate("()=>[...document.querySelectorAll('#b219P .pv')].map(x=>x.textContent.replace(/\\s+/g,' ').trim())")
        ok(len(pv)==5 and '이미' in pv[3],f'[{w}] 미리보기 5줄(변기는 이미 있음)',pv)
        pg.evaluate("()=>document.querySelector('#b219P [data-b219p=\"0\"]').click()");pg.wait_for_timeout(200)
        t2=pg.evaluate("()=>document.getElementById('b219T').value.split('\\n')[0]")
        ok(t2=='세면대 14',f'[{w}] 주기 칩 누르면 줄 숫자가 바뀜(7→14)',t2)
        pg.screenshot(path=f'/tmp/work/sheet-{w}.png')
        pg.evaluate("()=>document.querySelector('#b219P [data-b219go]').click()");pg.wait_for_timeout(800)
        r=pg.evaluate("()=>{const ks=Object.values(TASKS).filter(t=>t.parent===__T.bh&&t.status===0);return ks.map(k=>[k.title,k.rep&&k.rep.i,k.rep&&k.rep.after,!!k.care76,k.due])}")
        names=sorted(x[0] for x in r)
        ok(len(r)==6 and '세면대' in names and '줄눈' in names,f'[{w}] 4개 추가(변기 중복 제외) → 하위 6개',names)
        d={x[0]:x for x in r}
        ok(d['세면대'][1]==14 and d['배수구 머리카락'][1]==3 and d['줄눈'][1]==30 and d['샤워부스 물때'][1]==14,f'[{w}] 주기 반영',[(k,v[1]) for k,v in d.items()])
        ok(all(x[2]==1 and x[3] for x in r if x[0] not in ('변기','욕실 바닥')),f'[{w}] 끝내고 n일 뒤·관리')
        dues=sorted({d[n][4] for n in ('세면대','배수구 머리카락','샤워부스 물때','줄눈')})
        ok(len(dues)==4,f'[{w}] 첫 차례가 날마다 나눠짐',dues)
        ok(not pg.evaluate("()=>!!document.querySelector('#sheetC .b219')") or pg.evaluate("()=>document.getElementById('sheet').hidden"),f'[{w}] 창 닫힘')
        # 새 구역
        pg.evaluate("()=>document.querySelector('.care76.bar [data-b219=new]').click()");pg.wait_for_timeout(500)
        pg.evaluate("()=>document.querySelector('[data-b219z=\"주방 청소\"]').click()");pg.wait_for_timeout(200)
        ch=pg.evaluate("()=>[...document.querySelectorAll('#b219R .chipbtn')].map(x=>x.textContent.trim())")
        ok(any('싱크대' in c for c in ch),f'[{w}] 새 구역 — 주방 추천이 뜸',ch[:3])
        pg.fill('#b219T','싱크대 7\n가스레인지');pg.wait_for_timeout(200)
        pg.evaluate("()=>document.querySelector('#b219P [data-b219go]').click()");pg.wait_for_timeout(800)
        r2=pg.evaluate("()=>{const h=Object.values(TASKS).find(t=>t.title==='주방 청소');return h?[isCare76(h),Object.values(TASKS).filter(t=>t.parent===h.id).length]:null}")
        ok(r2==[True,2],f'[{w}] 새 구역 머리+하위 2개',r2)
        # 상세 안 버튼
        pg.evaluate("()=>{openTaskSheet(__T.bh)}");pg.wait_for_timeout(600)
        ok(pg.evaluate("()=>!!document.querySelector('#sheetC [data-b219]')"),f'[{w}] 구역 상세 📦 칸에 ＋ 여러 개 한 번에')
        ok(not any('PAGEERR' in e for e in errs),f'[{w}] 오류 없음',errs[:2])
        pg.screenshot(path=f'/tmp/work/t256-{w}.png')
        b.close()
print('FAILS',len(F),F)
