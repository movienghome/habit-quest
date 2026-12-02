"""v13.53 — 돌아보기 손보기: ① 컨디션 달력 칸 누르면 그날 창 ② 그래프 점 누르면 말풍선 ③ 전투 기록 날짜 카드(접힘·모두 펼치기·달력 창에서 이동)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const td=gk76();let ks=[];for(let i=1;i<=3;i++){const k=addDays(td,-i);ks.push(k);const d=dayOf(k);d.entries=d.entries||[];
  d.entries.push({id:'a'+i,kind:'act',aid:'x',type:'bad',name:'시험 나쁜 '+i,t:'21:0'+i,n:1,xp:0,cond:-10*i,area:C.areas[0].id});
  d.entries.push({id:'b'+i,kind:'act',aid:'y',type:'good',name:'시험 좋은 '+i,t:'10:0'+i,n:1,xp:3,cond:6,area:C.areas[0].id});
  d.weight=70+i}
  dayOf(td).entries.push({id:'c0',kind:'act',aid:'y',type:'good',name:'시험 오늘',t:'09:00',n:1,xp:3,cond:5,area:C.areas[0].id});
  save('days');render();return ks}"""
with sync_playwright() as pw:
    for (W,H,tag) in ((1400,900,'PC'),(390,800,'폰')):
        b,pg=run(pw,W,H)
        ks=pg.evaluate(SEED)
        # ① 컨디션 달력
        pg.evaluate("location.hash='stats'");pg.wait_for_timeout(700)
        n=pg.evaluate("document.querySelectorAll('#heat rect[data-d162]').length")
        ok(n>=60,tag+' ① 달력 칸마다 눌림 표시',n)
        pg.evaluate(f"document.querySelector('#heat rect[data-d162=\"{ks[0]}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(300)
        pop=pg.inner_text('#pop')
        ok('HP' in pop and '시험 나쁜 1' in pop and '시험 좋은 1' in pop,tag+' ① 그날 창에 HP·깎인 것·오른 것',pop[:160].replace('\n',' / '))
        ok(pg.is_visible('[data-go162]'),tag+' ① 📜 전투 기록에서 보기 단추')
        # 전투 기록으로 이동 → 그날 카드 펼침
        pg.click('[data-go162]');pg.wait_for_timeout(900)
        hdr=pg.evaluate(f"fmtD('{ks[0]}')+' ('+wdOf('{ks[0]}')+')'")
        op=pg.evaluate("[...document.querySelectorAll('details.bday162')].map(d=>[d.dataset.k162,d.open])")
        ok(any(k==hdr and o for k,o in op),tag+' ① 이동 뒤 그날 카드만 펼쳐 있음',op[:4])
        # ③ 날짜 카드
        pg.evaluate("ui.bd162={};renderBlog()");pg.wait_for_timeout(200)
        op=pg.evaluate("[...document.querySelectorAll('details.bday162')].map(d=>d.open)")
        ok(len(op)>=3 and op[0] and not any(op[1:]),tag+' ③ 기본은 맨 위 날만 펼침',op)
        sm=pg.inner_text('details.bday162 > summary')
        ok('♥' in sm and '▲' in sm,tag+' ③ 줄에 HP·▲▼ 개수',sm.replace('\n',' | '))
        pg.click('[data-bd162]');pg.wait_for_timeout(250)
        ok(all(pg.evaluate("[...document.querySelectorAll('details.bday162')].map(d=>d.open)")),tag+' ③ 모두 펼치기')
        pg.click('[data-bd162]');pg.wait_for_timeout(250)
        ok(not any(pg.evaluate("[...document.querySelectorAll('details.bday162')].map(d=>d.open)")),tag+' ③ 모두 접기')
        pg.click('details.bday162 > summary');pg.wait_for_timeout(200)
        pg.evaluate("renderBlog()");pg.wait_for_timeout(150)
        ok(pg.evaluate("document.querySelectorAll('details.bday162')[0].open"),tag+' ③ 눌러 펼친 상태가 다시 그려도 유지')
        sw=pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        ok(sw,tag+' ③ 가로 넘침 없음')
        # ② 그래프 말풍선
        pg.evaluate("location.hash='body'");pg.wait_for_timeout(700)
        nh=pg.evaluate("document.querySelectorAll('.ht162').length")
        ok(nh>=40,tag+' ② 그래프마다 점 칸',nh)
        pg.evaluate(f"document.querySelector('.ht162[data-ty=\"c\"][data-k=\"{ks[0]}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(200)
        t=pg.inner_text('#lt162')
        ok('HP' in t and '시험 나쁜 1' in t,tag+' ② 컨디션 흐름 말풍선',t)
        pg.evaluate(f"document.querySelector('.ht162[data-ty=\"w\"][data-k=\"{ks[1]}\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))");pg.wait_for_timeout(200)
        t=pg.inner_text('#lt162')
        ok('kg' in t and '72' in t,tag+' ② 몸무게 말풍선',t)
        vis=pg.evaluate("(()=>{const e=document.getElementById('lt162');const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&!e.hidden})()")
        ok(vis,tag+' ② 말풍선이 화면 안')
        end=pg.evaluate("['wChart','cChart'].map(id=>{const e=document.getElementById(id);return e.scrollWidth<=e.clientWidth+2||e.scrollLeft+e.clientWidth>=e.scrollWidth-3})")
        ok(all(end),tag+' ② 그래프는 처음에 오른쪽 끝(오늘)이 보임',end)
        pg.mouse.click(5,5);pg.wait_for_timeout(150)
        ok(pg.evaluate("document.getElementById('lt162').hidden"),tag+' ② 다른 곳 누르면 닫힘')
        # 달력: 기록 없는 날
        pg.evaluate("location.hash='stats'");pg.wait_for_timeout(500)
        pg.evaluate("openInfo('cal162:2000-01-02')");pg.wait_for_timeout(150)
        ok('기록이 없어요' in pg.inner_text('#pop'),tag+' ① 기록 없는 날 안내')
        bad=[e for e in errs if 'favicon' not in e];ok(not bad,tag+' 오류 없음',bad[:3]);errs.clear()
        b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
