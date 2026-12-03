"""v13.57 — 할 일 상세 메모 서식·이미지(w167)"""
import os,base64
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg)
        pg.evaluate("window.lv168&&(window.lv168.raw=true)")   # v13.58: 이 시험은 원문 글 칸 기준
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.evaluate("(()=>{const t=newTask({title:'서식 시험'});saveTask(t);window.__tid=t.id;openTaskSheet(t.id)})()");pg.wait_for_timeout(600)
        has=pg.evaluate("!!document.getElementById('tsNote')")
        ok(has,f'{w}px 상세 메모 칸이 열림')
        if not has:b.close();continue
        ok(pg.evaluate("!!document.querySelector('.tb167')"),'서식 줄 있음')
        pg.evaluate("(()=>{const ta=document.getElementById('tsNote');ta.value='가나다';ta.focus();ta.setSelectionRange(0,3)})()")
        pg.click('[data-f167="**"]');pg.wait_for_timeout(200)
        v=pg.evaluate("TASKS[__tid].note");ok(v=='**가나다**','굵게 단추가 마크다운으로 감쌈',v)
        pg.click('[data-f167="**"]');pg.wait_for_timeout(200)
        v=pg.evaluate("document.getElementById('tsNote').value");ok(v=='가나다','한 번 더 누르면 풀림',v)
        pg.evaluate("(()=>{const ta=document.getElementById('tsNote');ta.value='a **b** ==c== *d* ~~e~~';tsCommit(false);drawTaskSheet()})()");pg.wait_for_timeout(300)
        h=pg.evaluate("(document.querySelector('.nv79')||{}).innerHTML||''")
        ok('<b>b</b>' in h and 'hl167' in h and '<i>d</i>' in h and '<s>e</s>' in h,'보기 모습에 굵게·하이라이트·기울임·취소선',h[:120])
        pg.evaluate("(()=>{document.getElementById('tsNote').value='<b>x</b> **y**';tsCommit(false);drawTaskSheet()})()");pg.wait_for_timeout(200)
        h=pg.evaluate("document.querySelector('.nv79').innerHTML");ok('&lt;b&gt;' in h,'HTML은 글자로만 보임(주입 막힘)')
        # 이미지: 큰 그림을 줄여 붙이기
        d=pg.evaluate("""(async()=>{const c=document.createElement('canvas');c.width=2400;c.height=1600;const g=c.getContext('2d');for(let i=0;i<400;i++){g.fillStyle='hsl('+(i*7%360)+',70%,50%)';g.fillRect(Math.random()*2400,Math.random()*1600,200,200)}
          const bl=await new Promise(r=>c.toBlob(r,'image/png'));const f=new File([bl],'a.png',{type:'image/png'});const dt=new DataTransfer();dt.items.add(f);const i=document.getElementById('f167');i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}));
          await new Promise(r=>setTimeout(r,1500));const a=TASKS[__tid].imgs167||[];const im=new Image();im.src=a[0]||'';await new Promise(r=>im.onload=r);return [a.length,Math.round((a[0]||'').length*.75/1024),im.width,im.height]})()""")
        ok(d[0]==1 and d[1]<=110 and max(d[2],d[3])<=800,'이미지가 800px·약 100KB 이하로 줄어 붙음',d)
        ok(pg.evaluate("document.querySelectorAll('.im167 img').length")==1,'썸네일이 보임')
        pg.click('[data-x167="0"]');pg.wait_for_timeout(200)
        ok(pg.evaluate("!(TASKS[__tid].imgs167||[]).length"),'✕로 지움')
        ok(not errs,'오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
