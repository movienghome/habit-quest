"""v13.60 — 시간표 '놓은 관리' 머리 칩 합치기(📅 놓음 n) · 관리 창 놓은 것 맨 위 묶음 (w173·w128)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{const mk=(n)=>{const t=newTask({title:n,list:'inbox'});careOn77(t,7);t.due=midKey68();saveTask(t);return t};
          window.__ids=['놓음 수질','놓음 빨래','놓음 눈썹','안놓음 거울'].map(n=>mk(n).id);
          location.hash='cal';render()}""");pg.wait_for_timeout(900)
        pg.evaluate("(()=>{C.ui.cal.mode='week';ui.calAnchor=midKey68();ui.calSel=midKey68();save('config');renderCal()})()");pg.wait_for_timeout(700)
        pg.evaluate("()=>{const k=midKey68();[0,1,2].forEach(i=>place126(TASKS[__ids[i]],k,''));render();renderCal()}");pg.wait_for_timeout(900)
        cell="#calPane .tgall [data-drop='allday:'+K+']"
        K=pg.evaluate("midKey68()")
        sel=f"#calPane .tgall [data-drop='allday:{K}']"
        txt=pg.evaluate("(s)=>{const c=document.querySelector(s);const h=c&&c.querySelector('[data-ctask^=\"cb76_\"]');return h?h.textContent.replace(/\\s+/g,' '):null}",sel)
        ok(txt and '놓음' in txt and '3' in txt and '관리' in txt,f'[{w}] 머리 칩에 안 놓은 개수와 📅 놓음 3이 같이 적힘',txt)
        left=pg.evaluate("(s)=>[...document.querySelector(s).querySelectorAll('.cchip[data-ctask]:not(.done)')].map(x=>x.textContent).join('|')",sel)
        ok('놓음 수질' not in left and '놓음 빨래' not in left,f'[{w}] 놓은 관리 낱개 칩은 종일 칸에서 사라짐(머리 칩 하나로)',left)
        pg.evaluate("(s)=>document.querySelector(s+' [data-ctask^=\"cb76_\"]').click()",sel);pg.wait_for_timeout(600)
        heads=pg.evaluate("[...document.querySelectorAll('#sheetC .tgh66')].map(x=>x.textContent.replace(/\\s+/g,' ').trim())")
        ok(len(heads)>=2 and '놓은 3개' in heads[0] and '차례' in heads[1],f'[{w}] 관리 창: 오늘 하기로 놓은 3개가 맨 위 묶음, 그다음 차례',heads)
        order=pg.evaluate("[...document.querySelectorAll('#sheetC .d128r b')].map(x=>x.textContent)")
        ok(all(('놓음' in x) for x in order[:3]) and '안놓음 거울' in order[3:],f'[{w}] 놓은 줄이 위 3개, 안 놓은 줄은 그 아래',order)
        pg.evaluate("closeSheet()");pg.wait_for_timeout(300)
        # 안 놓은 차례가 없는 날: 머리 칩이 없어도 '놓음' 칩 하나
        pg.evaluate("()=>{const k=midKey68();place126(TASKS[__ids[3]],k,'');render();renderCal()}");pg.wait_for_timeout(900)
        t2=pg.evaluate("(s)=>{const c=document.querySelector(s);const x=c&&c.querySelector('.b173p');return x?x.textContent.replace(/\\s+/g,' '):null}",sel)
        hd=pg.evaluate("(s)=>{const c=document.querySelector(s);return !!(c&&c.querySelector('[data-ctask^=\"cb76_\"]'))}",sel)
        ok((t2 and '놓음' in t2 and '4' in t2) or hd,f'[{w}] 안 놓은 차례가 없으면 🧽 📅 놓음 4 칩(또는 머리 칩)이 있음',[t2,hd])
        if t2:
            pg.evaluate("(s)=>document.querySelector(s+' .b173p').click()",sel);pg.wait_for_timeout(500)
            ok(pg.evaluate("!!document.querySelector('#sheetC .d128r')"),f'[{w}] 그 칩을 누르면 관리 창이 열림')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
