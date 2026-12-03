"""v13.58 — 할 일 상세 메모 라이브뷰(w168) · 메모 칸 높이 고정"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def note(pg):
    pg.wait_for_timeout(700);return pg.evaluate("TASKS[__tid].note")
def lines(pg):return pg.evaluate("[...document.querySelectorAll('#lv168 .l168')].map(d=>({t:d.textContent,act:d.classList.contains('act'),h:d.innerHTML}))")
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.evaluate("(()=>{const t=newTask({title:'라이브 시험',note:'첫 줄 **굵게** 와 ==표시==\\n- [ ] 할 것\\n- 점\\n끝'});saveTask(t);window.__tid=t.id;openTaskSheet(t.id)})()");pg.wait_for_timeout(700)
        ok(pg.evaluate("!!document.getElementById('lv168')"),f'{w}px 라이브 칸이 있음')
        ok(pg.evaluate("document.getElementById('tsNote').classList.contains('hid78')"),'옛 글 칸은 숨음')
        L=lines(pg);ok(len(L)==4,'줄 4개',len(L))
        ok('<b>굵게</b>' in L[0]['h'] and 'hl167' in L[0]['h'],'서식이 바로 적용돼 보임(기호 숨김)',L[0]['t'])
        ok('**' not in L[0]['t'],'기호 `**`는 안 보임')
        ok('nc79' not in L[1]['h'] and '☐' in L[1]['h'],'체크박스가 보임')
        # 첫 줄 누르면 그 줄만 원문
        pg.click('#lv168 .l168:nth-child(1) .c168');pg.wait_for_timeout(300)
        L=lines(pg);ok(L[0]['act'] and '**굵게**' in L[0]['t'],'누른 줄만 원문(기호 보임)',L[0]['t'])
        ok(not L[1]['act'],'다른 줄은 그대로 서식')
        # 글자 입력 → 원문 반영
        pg.keyboard.press('End');pg.keyboard.type(' 더');pg.wait_for_timeout(200)
        ok(note(pg).startswith('첫 줄 **굵게** 와 ==표시== 더'),'입력이 메모에 저장됨',note(pg)[:30])
        # Enter 로 줄 나누기
        pg.keyboard.press('Enter');pg.keyboard.type('새줄');pg.wait_for_timeout(200)
        n=note(pg).split('\n');ok(n[1]=='새줄' and len(n)==5,'Enter로 줄이 나뉨',n)
        # 목록에서 Enter 이어쓰기
        pg.click('#lv168 .l168:nth-child(3) .c168');pg.wait_for_timeout(300);pg.keyboard.press('End');pg.keyboard.press('Enter');pg.keyboard.type('다음');pg.wait_for_timeout(200)
        n=note(pg).split('\n');ok(n[3]=='- [ ] 다음','체크 목록 줄에서 Enter 하면 다음 체크 항목',n)
        # Backspace 줄 합치기
        pg.keyboard.press('Home');pg.keyboard.press('Home');pg.wait_for_timeout(100)
        # 줄 맨 앞에서 Backspace → 합침 (맨 앞: 원문이라 Home 한 번이면 줄 맨 앞)
        before=len(note(pg).split('\n'));pg.keyboard.press('Backspace');pg.wait_for_timeout(200)
        ok(len(note(pg).split('\n'))==before-1,'줄 맨 앞 Backspace가 앞줄과 합쳐짐',note(pg))
        # 되돌리기
        pg.keyboard.press('Control+z');pg.wait_for_timeout(200)
        ok(len(note(pg).split('\n'))==before,'Ctrl+Z로 되돌려짐')
        # 서식 단추: 글 선택 후 B
        pg.evaluate("TASKS[__tid].note='가나다\\n라마'");pg.evaluate("drawTaskSheet()");pg.wait_for_timeout(300)
        pg.click('#lv168 .l168:nth-child(1) .c168');pg.wait_for_timeout(200)
        ok(not pg.evaluate("document.querySelector('.tb167').offsetHeight"),'글을 안 골랐으면 서식 상자는 접힘(공간 안 차지)')
        pg.keyboard.press('Home');pg.keyboard.press('Shift+End');pg.wait_for_timeout(250)
        ok(pg.evaluate("document.querySelector('.tb167').offsetHeight>0 && document.querySelector('.tb167').getBoundingClientRect().top>=0"),'글을 고르면 서식 상자가 그 위에 뜸')
        pg.click('[data-f167="=="]');pg.wait_for_timeout(250)
        ok(note(pg).split('\n')[0]=='==가나다==','H 단추가 선택한 글을 ==로 감쌈',note(pg))
        pg.click('[data-f167="=="]');pg.wait_for_timeout(250)
        ok(note(pg).split('\n')[0]=='가나다','한 번 더 누르면 풀림',note(pg))
        # 렌더링된 줄에서 글 선택 후 굵게(줄을 안 눌러도)
        pg.evaluate("TASKS[__tid].note='a **b** c'");pg.evaluate("drawTaskSheet()");pg.wait_for_timeout(300)
        pg.evaluate("(()=>{const c=document.querySelector('#lv168 .c168');const b=c.querySelector('b').firstChild;const r=document.createRange();r.setStart(b,0);r.setEnd(b,1);const s=getSelection();document.getElementById('lv168').focus();s.removeAllRanges();s.addRange(r)})()");pg.wait_for_timeout(100)
        pg.keyboard.press('Control+b');pg.wait_for_timeout(250)
        ok(note(pg)=='a b c','보이는 굵은 글 선택 → Ctrl+B로 굵게 풀림(기호 위치 계산)',note(pg))
        # 체크박스 누르기
        pg.evaluate("TASKS[__tid].note='- [ ] 일\\n끝'");pg.evaluate("drawTaskSheet()");pg.wait_for_timeout(300)
        pg.click('#lv168 [data-t168="tog"]');pg.wait_for_timeout(200)
        ok(note(pg).startswith('- [x] 일'),'체크박스를 누르면 [x]',note(pg))
        ok(pg.evaluate("document.querySelector('#lv168 .l168.dn')!==null"),'끝낸 항목은 취소선 줄(dn)')
        # 높이 고정
        pg.evaluate("TASKS[__tid].note='한 줄'");pg.evaluate("drawTaskSheet()");pg.wait_for_timeout(300)
        h0=pg.evaluate("document.getElementById('lv168').offsetHeight")
        bb=pg.evaluate("(()=>{const r=document.querySelector('.gp168').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
        pg.mouse.move(bb[0],bb[1]);pg.mouse.down();pg.mouse.move(bb[0],bb[1]+120,steps=6);pg.mouse.up();pg.wait_for_timeout(300)
        h1=pg.evaluate("document.getElementById('lv168').offsetHeight")
        ok(h1>h0+80,'손잡이를 끌면 높이가 늘어남',(h0,h1))
        sv=pg.evaluate("TASKS[__tid].nh168");ok(sv and abs(sv-h1)<=2,'그 할 일에 높이 저장(nh168)',(sv,h1))
        pg.evaluate("closeSheet&&closeSheet()");pg.wait_for_timeout(200);pg.evaluate("openTaskSheet(__tid)");pg.wait_for_timeout(500)
        h2=pg.evaluate("document.getElementById('lv168').offsetHeight");ok(abs(h2-h1)<=2,'다시 열어도 같은 높이',(h1,h2))
        pg.evaluate("(()=>{const t=newTask({title:'다른 할 일'});saveTask(t);window.__t2=t.id;closeSheet();openTaskSheet(t.id)})()");pg.wait_for_timeout(500)
        h3=pg.evaluate("document.getElementById('lv168').offsetHeight");ok(abs(h3-h1)>40,'다른 할 일은 영향 없음',(h1,h3))
        pg.evaluate("closeSheet();openTaskSheet(__tid)");pg.wait_for_timeout(500)
        pg.dblclick('.gp168');pg.wait_for_timeout(300)
        ok(pg.evaluate("TASKS[__tid].nh168===undefined"),'두 번 누르면 자동 높이로(저장 지움)')
        # 원문 단추
        pg.keyboard.press('Control+/');pg.wait_for_timeout(300)
        ok(pg.evaluate("!document.getElementById('tsNote').classList.contains('hid78')"),'원문 단추: 옛 글 칸으로')
        pg.keyboard.press('Control+/');pg.wait_for_timeout(300)
        ok(pg.evaluate("!!document.getElementById('lv168')&&!document.getElementById('lv168').closest('.hid78')"),'다시 누르면 라이브')
        ok(not errs,'오류 없음',errs[:3]);b.close()
print('FAILS',len(F),F)
