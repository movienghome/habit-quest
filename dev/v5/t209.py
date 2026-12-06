"""v13.63 — 할 일 추가 창 칩+드롭다운(w179): 목록·관리·중요도·영역, 입력줄 기호와 맞물림"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.ui.cal=Object.assign({},C.ui.cal,{mode:'month'});save('config');location.hash='cal';render()}""");pg.wait_for_timeout(900)
        k=pg.evaluate("()=>[...document.querySelectorAll('#calMain .mgrid .mc')][10].dataset.calday")
        pg.evaluate("(k)=>calAddDay(k)",k);pg.wait_for_timeout(600)
        chips=lambda:pg.evaluate("()=>[...document.querySelectorAll('#c132p [data-ch179]')].map(b=>b.textContent.replace(/\\s+/g,' ').trim())")
        c0=chips();ok(len(c0)==4 and ('목록' in c0[0] or 'Fixed' in c0[0]) and '관리' in c0[1] and '중요도' in c0[2] and '영역' in c0[3],f'[{w}] 처음부터 칩 4개가 보임(입력 전)',c0)
        rows=pg.evaluate("()=>{const f=document.querySelector('#sheetC form.tadd'),h=document.querySelector('#c132p');return [Math.round(h.getBoundingClientRect().height),document.documentElement.scrollWidth<=innerWidth+2]}")
        ok(rows[0]<=70 and rows[1],f'[{w}] 칩 줄이 한두 줄 안(공간 안 늘림)·가로 안 넘침',rows)
        pg.fill('#cal58Add','재정상황 카운슬링 14시');pg.wait_for_timeout(300)
        pg.click('#c132p [data-ch179="list"]');pg.wait_for_timeout(300)
        ok(pg.evaluate("()=>!!document.getElementById('dd179')&&document.querySelectorAll('#dd179 [data-dd179]').length>=3"),f'[{w}] 목록 칩을 누르면 드롭다운이 열림')
        pg.evaluate("()=>{const b=[...document.querySelectorAll('#dd179 [data-dd179]')].find(x=>/Fixed/.test(x.textContent)&&!/^\\s*(✓ )?기본/.test(x.textContent));b.click()}");pg.wait_for_timeout(400)
        v=pg.input_value('#cal58Add');c1=chips()
        ok('^fixed' in v and '14시' in v and 'Fixed' in c1[0] and not pg.evaluate("()=>!!document.getElementById('dd179')"),f'[{w}] 고르면 입력줄에 ^fixed가 들어가고 칩이 목록 이름으로 바뀜',[v,c1[0]])
        # 입력줄 기호로 직접 써도 칩이 따라옴 + 다시 고르면 기호 교체(중복 없음)
        pg.fill('#cal58Add','밥 먹기 %14 !! @몸 ^fixed ');pg.wait_for_timeout(300);c2=chips()
        ok('14일마다' in c2[1] and '중간' in c2[2] and '몸' in c2[3] and 'Fixed' in c2[0],f'[{w}] 기호로 직접 써도 칩이 값을 보여줌',c2)
        pg.click('#c132p [data-ch179="prio"]');pg.wait_for_timeout(250)
        pg.evaluate("()=>{[...document.querySelectorAll('#dd179 [data-dd179]')].find(x=>/높음/.test(x.textContent)).click()}");pg.wait_for_timeout(300)
        v=pg.input_value('#cal58Add');ok(v.count('!')==3 and '!!!' in v,f'[{w}] 중요도를 다시 고르면 기호가 바뀜(중복 없음)',v)
        pg.click('#c132p [data-ch179="care"]');pg.wait_for_timeout(250)
        pg.evaluate("()=>{[...document.querySelectorAll('#dd179 [data-dd179]')].find(x=>/관리 아님/.test(x.textContent)).click()}");pg.wait_for_timeout(300)
        v=pg.input_value('#cal58Add');ok('%' not in v,f'[{w}] 관리 아님을 고르면 % 기호가 빠짐',v)
        # Esc·바깥 누르기 닫힘
        pg.click('#c132p [data-ch179="area"]');pg.wait_for_timeout(250);pg.keyboard.press('Escape');pg.wait_for_timeout(200)
        ok(pg.evaluate("()=>!document.getElementById('dd179')"),f'[{w}] Esc로 드롭다운 닫힘(창은 그대로)')
        # 실제로 추가: 목록이 반영되고 칩은 입력이 비면 초기화
        n0=pg.evaluate("()=>Object.keys(TASKS).length")
        pg.fill('#cal58Add','칩 시험 할 일 ^fixed ');pg.press('#cal58Add','Enter');pg.wait_for_timeout(700)
        r=pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='칩 시험 할 일');return t?[t.list,t.due]:null}")
        ok(r and r[0]=='Lfixed',f'[{w}] 칩/기호로 고른 목록이 실제 할 일에 들어감',r)
        c3=chips();ok(len(c3)==4,f'[{w}] 추가 뒤에도 칩 줄이 남아 있음(연속 추가)',c3)
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
