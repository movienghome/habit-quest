"""v13.82 — 더보기 타일 5개로 합치기 · 틱틱 가져오기 칸 숨김 (w200·v199.css)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900,pre="window.__coarse75=%d;"%(1 if w<500 else 0));closepops(pg);errs.clear()
        pg.evaluate("location.hash='more'");pg.wait_for_timeout(800)
        h=pg.evaluate("[...document.querySelectorAll('.moretile')].map(a=>a.getAttribute('href'))")
        ok(h==['#gacha','#review','#shop','#edit','#guide'],f'[{w}] 더보기 타일 5개',h)
        ok('유리병' in pg.evaluate("document.querySelector('.moretile[href=\"#review\"]').innerText"),f'[{w}] 돌아보기 설명에 유리병·통계·여정·몸 기록')
        ok(pg.evaluate("document.getElementById('ttBox').offsetParent===null"),f'[{w}] 틱틱 가져오기 칸 숨김')
        for r in ('jars','stats','journey','body'):
            pg.evaluate("(r)=>{location.hash=r}",r);pg.wait_for_timeout(700)
            ok(pg.evaluate("[...document.querySelectorAll('a[href=\"#review\"],button,a')].some(e=>e.offsetParent&&/돌아보기|이번 주/.test(e.innerText))"),f'[{w}] #{r} 화면에서 돌아보기로 가는 길')
        pg.evaluate("location.hash='review'");pg.wait_for_timeout(700)
        ok(all(pg.evaluate("(r)=>!![...document.querySelectorAll('a[href=\"#'+r+'\"],[data-go=\"'+r+'\"],button')].find(e=>e.offsetParent&&(e.getAttribute('href')==='#'+r||(e.dataset.go||e.dataset.rv||'')===r))",r) for r in ('jars','stats','journey','body')),f'[{w}] 돌아보기 칩에서 4곳 모두 감')
        ok(not errs,f'[{w}] 오류 없음',errs[:3])
        b.close()
print('FAILS',len(F));raise SystemExit(1 if F else 0)
