"""v13.56 — 경보판 설명 팝업 · 돌아보기 설명 · 홈 내일 짜기 칩 늘 보임"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def sheet(pg):return pg.evaluate("(()=>{const s=document.getElementById('sheetC');return s?s.innerText:''})()")
def fake(pg,ic,tx,cls='warn'):
    pg.evaluate("""([ic,tx,cls])=>{const ul=document.getElementById('alerts');ul.insertAdjacentHTML('afterbegin','<li id="fk" class="'+cls+' x164"><span class="ic">'+ic+'</span><span>'+tx+'</span></li>');document.getElementById('fk').click()}""",[ic,tx,cls]);pg.wait_for_timeout(300)
def run_one(w,h):
  with sync_playwright() as pw:
    b,pg=run(pw,w,h);closepops(pg)
    pg.evaluate("location.hash='home';render()");pg.wait_for_timeout(600)
    # ③ 내일 짜기 칩: 시간 상관없이(닫기·끝냄 상태여도)
    pg.evaluate("ui.n93x=midKey68();C.tm93done=C.tm93done||{};C.tm93done[addDays(midKey68(),1)]=1;render()");pg.wait_for_timeout(300)
    ok(pg.evaluate("!!document.querySelector('.n93 [data-w93open]')"),f'{w}px 내일 짜기 칩이 닫기·끝냄 상태에서도 보임')
    ok(pg.evaluate("!document.querySelector('.n93 [data-w93x]')"),'닫기 × 없음')
    # ① 지난 할 일 경보 → 눌러서 설명
    pg.evaluate("""(()=>{const a=addTaskFrom('시험밀린일');a.due=addDays(midKey68(),-3);saveTask(a);render()})()""");pg.wait_for_timeout(500)
    li=pg.evaluate("[...document.querySelectorAll('#alerts li')].map(l=>l.textContent)")
    ok(any('지난 할 일' in t for t in li),'지난 할 일 경보가 있음',li[:3])
    ok(pg.evaluate("[...document.querySelectorAll('#alerts li.x164')].length>0"),'경보 줄에 눌러서 열기 표시')
    pg.evaluate("[...document.querySelectorAll('#alerts li')].find(l=>/지난 할 일/.test(l.textContent)).click()");pg.wait_for_timeout(400)
    t=sheet(pg);ok('무슨 뜻이에요' in t and '시험밀린일' in t and '어떻게 줄여요' in t,'지난 할 일 설명 창(뜻·목록·대책)',t[:60].replace('\n',' '))
    pg.evaluate("closeSheet()");pg.wait_for_timeout(200)
    # 방치
    pg.evaluate("""(()=>{const td=dateKey(),a=C.actions.find(x=>x.type==='good'&&!x.doneAt&&daysSince(x.id,td)>=3)||C.actions.find(x=>x.type==='good'&&!x.doneAt);window.__A=a.name;for(const k in DAYS){const d=DAYS[k];if(d&&d.entries)d.entries=d.entries.filter(e=>e.aid!==a.id)}{const od=dayOf(addDays(td,-5));od.entries=od.entries||[];od.entries.push({id:uid(),kind:'act',aid:a.id,type:'good',name:a.name,xp:5,gold:0,cond:0,t:'09:00'})}C.watches=C.watches||[];C.watches.push({action:a.id,days:1,penalty:5});NLC69.clear();render()})()""");pg.wait_for_timeout(500)
    nm=pg.evaluate("window.__A")
    has=pg.evaluate("[...document.querySelectorAll('#alerts li')].some(l=>/일째 안 했어요/.test(l.textContent))")
    if has:
        pg.evaluate("[...document.querySelectorAll('#alerts li')].find(l=>/일째 안 했어요/.test(l.textContent)).click()");pg.wait_for_timeout(400)
        t=sheet(pg);ok('방치 경보' in t and '왜 지금 떴나요' in t and '어떻게 없애요' in t,'방치 설명 창',t[:50].replace('\n',' '));pg.evaluate("closeSheet()")
    else:
        ok(False,'방치 경보가 안 뜸',pg.evaluate("JSON.stringify([C.watches.slice(-1),neglectList(dateKey()).length,typeof NLC69])"))
    pg.evaluate("C.watches=C.watches.filter(w=>w.days!==1||w.penalty!==5);render()")
    # 합성 줄들
    for ic,tx,key in [('⚠',"최근 7일 '술' 3번. 같은 나쁜 행동이 3번 넘게 반복돼 점수가 더 깎여요.",'같은 나쁜 행동'),
                      ('⚠',"몸무게 7일 평균이 2주 전보다 1.2kg 올랐어요. 이번 주 식사를 돌아봐요.",'몸무게'),
                      ('☠',"'시험밀린일' 삼진아웃(3번 미룸). 쪼개거나, 버리거나, 오늘 해치워요.",'삼진아웃'),
                      ('🔮',"이 속도면 내일 '병' 병이 가득 차요.",'병이 곧 차요')]:
        fake(pg,ic,tx);t=sheet(pg);ok(key in t,f'설명 창: {key}',t[:40].replace('\n',' '));pg.evaluate("closeSheet()");pg.wait_for_timeout(150)
    # 복귀
    pg.evaluate("""(()=>{const k=gk76(),d=dayOf(k);C.back93=C.back93||{};const e=(d.entries||[])[0];C.back93[k]={n:2,from:'low',e:e?e.id:'x'};render()})()""");pg.wait_for_timeout(500)
    ok(pg.evaluate("!!document.querySelector('#alerts li.rw93')"),'복귀 줄(🌱)이 뜸')
    pg.evaluate("document.querySelector('#alerts li.rw93').click()");pg.wait_for_timeout(400)
    t=sheet(pg);ok('넘어졌다는 건' in t and '일어선다는 건' in t and '2일 연속' in t,'복귀 설명 창',t[:60].replace('\n',' '));pg.evaluate("closeSheet()")
    # ② 돌아보기
    pg.evaluate("""(()=>{const d=document.createElement('div');d.id='rvT';d.innerHTML=reviewHTML59();document.body.appendChild(d)})()""")
    ok(pg.evaluate("!!document.querySelector('#rvT [data-h164]')"),'돌아보기 ? 단추')
    ok(pg.evaluate("!!document.querySelector('#rvT .r100[data-d164]')"),'복귀 줄이 눌림 표시')
    pg.evaluate("document.querySelector('#rvT [data-h164]').click()");pg.wait_for_timeout(300)
    t=sheet(pg);ok('돌아온 횟수' in t and '하루 쉬고 돌아옴' in t,'? 용어 설명 창',t[:40].replace('\n',' '));pg.evaluate("closeSheet()");pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('#rvT .r100[data-d164]').click()");pg.wait_for_timeout(300)
    t=sheet(pg);ok('넘어진 때' in t and '일어선 때' in t,'복귀 줄 상세(언제 넘어지고 어떻게 일어섬)',t[:60].replace('\n',' '))
    errs=pg.evaluate("window.__errs||[]");b.close()
for w,h in [(1400,900),(390,800)]:run_one(w,h)
print('FAILS',len(F),F);raise SystemExit(1 if F else 0)
