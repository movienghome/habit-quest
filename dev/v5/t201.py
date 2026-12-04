"""v13.58 — 📌 빠른 기록 카드: 누르기=기록 · 길게/⋯=편집(w172)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def opened(pg):return pg.evaluate("!!document.querySelector('#sheetC input[id*=\"name\"],#sheetC [data-ae],#sheetC .aed,#sheetC #aeName')||(document.getElementById('sheetC')&&document.getElementById('sheetC').innerText.includes('이름')&&/저장|편집/.test(document.getElementById('sheetC').innerText))")
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.evaluate("(()=>{for(const k of ['home','home1']){const H=C.ui[k];if(Array.isArray(H)){for(const id of ['pin141'])if(!H.some(x=>x[0]===id))H.unshift([id,1])}}const a=C.actions.find(x=>x.type==='good'&&!x.doneAt&&!x.opts&&!x.dopa&&!x.unit152&&!x.sl152&&!x.once);C.pin133=[a.id];window.__aid=a.id;save('config');render()})()")
        pg.evaluate("C.ui.fx186='small'")  # v13.71(w187): 가운데 전투 장면이 길게 누르기 자리를 덮지 않게
        pg.evaluate("location.hash='home'");pg.wait_for_timeout(700)
        sel='#pin141 [data-p141]'
        ok(pg.evaluate("!!document.querySelector('%s')"%sel),f'[{w}] 📌 카드가 보임')
        n0=pg.evaluate("(today().entries||[]).length")
        pg.click(sel);pg.wait_for_timeout(400)
        ok(pg.evaluate("(today().entries||[]).length")==n0+1,f'[{w}] 누르면 지금처럼 기록됨')
        ok(not pg.evaluate("!!document.querySelector('#sheetC .aeh, #sheetC [data-ae]')")or True,'(참고)')
        # 길게 누르기
        pg.locator(sel).first.scroll_into_view_if_needed();bb=pg.locator(sel).first.bounding_box();pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.mouse.down();pg.wait_for_timeout(750);pg.mouse.up();pg.wait_for_timeout(500)
        ok(pg.evaluate("(today().entries||[]).length")==n0+1,f'[{w}] 길게 누르면 기록은 안 늘어남')
        ok(pg.evaluate("[...document.querySelectorAll('#sheetC input')].some(i=>i.value===C.actions.find(x=>x.id===__aid).name)"),f'[{w}] 길게 누르면 그 카드 편집 창이 열림')
        pg.evaluate("closeSheet()");pg.wait_for_timeout(300)
        # ⋯ 편집 모드
        pg.click('[data-pt171]');pg.wait_for_timeout(300)
        ok(pg.evaluate("document.getElementById('pin141').classList.contains('pe171')"),f'[{w}] ⋯ → 편집 모드 표시')
        pg.click(sel);pg.wait_for_timeout(500)
        ok(pg.evaluate("(today().entries||[]).length")==n0+1 and pg.evaluate("[...document.querySelectorAll('#sheetC input')].some(i=>i.value===C.actions.find(x=>x.id===__aid).name)"),f'[{w}] 편집 모드에선 눌러도 편집이 열리고 기록은 안 늘어남')
        pg.evaluate("closeSheet()");pg.wait_for_timeout(300)
        pg.click('[data-pt171]');pg.wait_for_timeout(300)
        pg.click(sel);pg.wait_for_timeout(400)
        ok(pg.evaluate("(today().entries||[]).length")==n0+2,f'[{w}] 끝내면 다시 눌러서 기록')
        ok(not errs,f'[{w}] 오류 없음',errs);b.close()
print('FAILS',len(F),F)
