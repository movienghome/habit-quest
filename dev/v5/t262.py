# v13.128 시험 — 폰에서 관리 창이 옛 '띄운 창' 위치·크기로 잘려 뜨던 것(w129)
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
PRE="localStorage.setItem('hq_fl129',JSON.stringify({on:true,pos:{x:-30,y:8,w:700,h:900}}));"
RECT="(()=>{const r=document.getElementById('sheetC').getBoundingClientRect();return {t:r.top,b:r.bottom,l:r.left,r:r.right,H:innerHeight,W:innerWidth,fl:document.body.classList.contains('fl129')}})()"
with sync_playwright() as pw:
    # 폰: 옛 띄운 창 기억(PC에서 만든 큰 크기)이 있어도 원래 창으로
    b,pg=run(pw,390,800,pre=PRE);closepops(pg)
    J(pg,"careSheet76()");pg.wait_for_timeout(500)
    r=J(pg,RECT)
    ok(not r['fl'],'폰: 띄운 창 기억이 있어도 열 때 원래 창',r)
    ok(r['b']<=r['H']+1 and r['t']>=0 and r['l']>=0 and r['r']<=r['W']+1,'폰: 창이 화면 안에 다 들어옴',r)
    J(pg,"document.querySelector('[data-fl129]')&&1");
    # 폰에서 📌 띄우기를 눌러도 화면 안
    J(pg,"document.querySelector('[data-fl129]').click()");pg.wait_for_timeout(700)
    r=J(pg,RECT)
    ok(r['fl'] and r['b']<=r['H']+1 and r['t']>=0,'폰: 📌 띄우기 해도 화면 안에 들어옴',r)
    b.close()
    # PC: 기억이 그대로 쓰임
    b,pg=run(pw,1400,900,pre=PRE);closepops(pg)
    J(pg,"careSheet76()");pg.wait_for_timeout(500)
    ok(J(pg,RECT)['fl'],'PC: 띄운 창 기억은 그대로')
    b.close()
print('FAILS',len(FAILS),FAILS)
