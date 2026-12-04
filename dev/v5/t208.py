"""v13.63 — 월 달력: 날짜 한 번=칸 옆 카드(w178, 달력 안 밀림) · 두 번=할 일 추가 창 · 폰 길게 누르기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.ui.cal=Object.assign({},C.ui.cal,{mode:'month'});save('config');location.hash='cal';render()}""");pg.wait_for_timeout(900)
        fill=pg.evaluate("()=>document.body.classList.contains('calfill63')");ok(fill,f'[{w}] 월 보기가 꽉 채움 모드',fill)
        hs=lambda:pg.evaluate("()=>[...document.querySelectorAll('#calMain .mgrid .mc')].map(m=>Math.round(m.getBoundingClientRect().height))")
        h0=hs()
        k=pg.evaluate("()=>{const m=[...document.querySelectorAll('#calMain .mgrid .mc')][10];return m.dataset.calday}")
        pg.click(f'#calMain .mc[data-calday="{k}"]',position={'x':8,'y':8});pg.wait_for_timeout(700)
        r=pg.evaluate("""()=>{const b=document.querySelector('#calMain .dp178');if(!b)return null;const g=document.querySelector('#calMain .mgrid').getBoundingClientRect(),r=b.getBoundingClientRect();
          return {w:Math.round(r.width),inside:r.left>=g.left-1&&r.right<=g.right+1&&r.top>=g.top-1&&r.bottom<=g.bottom+1,hasAdd:!!b.querySelector('[data-add83]'),hasDay:!!b.querySelector('[data-x58day]'),old:!!document.querySelector('#calMain .dp64'),pos:getComputedStyle(b).position}}""")
        ok(r and (r['w']<=300 or w<760) and (r['inside'] or w<760) and r['hasAdd'] and r['hasDay'] and not r['old'],f'[{w}] 한 번 누르면 작은 카드(폭 ≤300·추가·하루 보기)가 뜨고 옛 가로 패널은 없음',r)
        h1=hs();ok(h0==h1,f'[{w}] 카드가 떠도 달력 칸 높이가 그대로(안 밀림)',[h0[:3],h1[:3]])
        # 바깥 누르면 닫힘
        pg.mouse.click(5,5) if w>=760 else pg.click('#calTitle') ;pg.wait_for_timeout(500)
        ok(pg.evaluate("()=>!document.querySelector('#calMain .dp178')"),f'[{w}] 카드 밖을 누르면 닫힘')
        # 두 번 누르기 = 할 일 추가 창
        bx=pg.evaluate("(k)=>{const r=document.querySelector(`#calMain .mc[data-calday='${k}']`).getBoundingClientRect();return [r.left+8,r.top+8]}",k)
        pg.mouse.click(bx[0],bx[1]);pg.wait_for_timeout(150);pg.mouse.click(bx[0],bx[1]);pg.wait_for_timeout(800)
        s=pg.evaluate("()=>{const i=document.getElementById('sheet').hidden?null:document.getElementById('cal58Add');const h=document.querySelector('#sheetC .sh h3,#sheet .sh h3');return {inp:!!i,h:h?h.textContent:null,cal:document.body.classList.contains('calfill63'),dayView:(C.ui.cal||{}).mode}}")
        ok(s['inp'] and s['h'] and str(int(k[8:])) in s['h'] and s['dayView']=='month',f'[{w}] 두 번 누르면 그 날짜 할 일 추가 창(하루 보기로 안 감)',s)
        pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(300)
        # 폰: 빈 곳 길게 누르기
        if w<760:
            pg.evaluate("""(k)=>{const c=document.querySelector(`#calMain .mc[data-calday="${k}"]`),r=c.getBoundingClientRect();window.__lp=[r.left+8,r.top+8];
              c.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true,clientX:r.left+8,clientY:r.top+8}))}""",k);pg.wait_for_timeout(750)
            ok(pg.evaluate("()=>!document.getElementById('sheet').hidden&&!!document.getElementById('cal58Add')"),f'[{w}] 폰: 빈 곳을 길게 누르면 할 일 추가 창')
            pg.evaluate("()=>{closeSheet();document.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))}");pg.wait_for_timeout(300)
            pg.evaluate("""(k)=>{const c=document.querySelector(`#calMain .mc[data-calday="${k}"]`),r=c.getBoundingClientRect();
              c.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true,clientX:r.left+8,clientY:r.top+8}));
              window.dispatchEvent(new PointerEvent('pointermove',{pointerType:'touch',clientX:r.left+40,clientY:r.top+40}))}""",k);pg.wait_for_timeout(750)
            ok(pg.evaluate("()=>document.getElementById('sheet').hidden"),f'[{w}] 폰: 길게 누르다 움직이면(끌기) 안 열림')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
