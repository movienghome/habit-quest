"""v13.59 — 관리↔위생 기본 목록 · 시간표 끝낸 관리 묶음 칩 · 메모 ☐ 체크박스로 버튼 (w173·w167·w168)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def J(pg,js):return pg.evaluate(js)
def add(pg,sel,text):
    """할 일 화면 입력 줄로 실제로 적기 — sel = 사이드바 선택('care'·'l:id'·'today')"""
    J(pg,"(s)=>{C.ui.tasks.sel=s;location.hash='tasks';render()}" if False else "0")
    pg.evaluate("(s)=>{C.ui.tasks=C.ui.tasks||{};C.ui.tasks.sel=s;location.hash='tasks';render()}",sel);pg.wait_for_timeout(500)
    pg.click('#tAdd');pg.fill('#tAdd',text);pg.keyboard.press('Enter');pg.wait_for_timeout(500)
    closepops(pg)
    pg.evaluate("()=>{const t=document.getElementById('toast');if(t){t.classList.remove('on')}}")
def find(pg,title):
    return pg.evaluate("(n)=>{const t=Object.values(TASKS).find(x=>x.title===n);return t?{id:t.id,list:t.list,care:!!t.care76}:null}",title)

with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg)
        errs.clear()
        # 위생 목록이 없으면 아무 것도 안 바뀜(기존 동작)
        pg.evaluate("window.__noHyg=!C.lists.some(l=>/위생|hygiene/i.test(l.name))")
        add(pg,'care','위생없음 시험')
        t=find(pg,'위생없음 시험');ok(t and t['care'],f'[{w}] 위생 목록이 없으면 관리 화면 입력은 예전처럼 관리로 들어감',t)
        # 위생 목록 만들기(+ Personal 확인)
        hid=pg.evaluate("(()=>{let p=C.lists.find(l=>/personal/i.test(l.name));if(!p){p={id:'Lpers',name:'Personal',folder:''};C.lists.push(p)}const h={id:'Lhyg',name:'🚿위생',folder:''};C.lists.push(h);save('config');window.__pers=p.id;return h.id})()")
        pers=pg.evaluate("window.__pers")
        # ① 관리 화면에서 적기 → 위생 목록 + 관리
        add(pg,'care','변기 닦기 시험')
        t=find(pg,'변기 닦기 시험');ok(t and t['list']==hid and t['care'],f'[{w}] 🧽 관리 화면에서 적으면 위생 목록 + 관리',t)
        # ② 위생 목록 화면에서 적기 → 관리
        add(pg,'l:'+hid,'세면대 닦기 시험')
        t=find(pg,'세면대 닦기 시험');ok(t and t['list']==hid and t['care'],f'[{w}] 위생 목록 화면에서 적으면 관리로',t)
        # ③ 평소(오늘)에서 적기 → Personal·관리 아님 (그대로)
        add(pg,'today','그냥 할일 시험')
        t=find(pg,'그냥 할일 시험');ok(t and t['list']==pers and not t['care'],f'[{w}] 오늘 화면에서 적으면 Personal·관리 아님(그대로)',t)
        # ④ ^위생 으로 적기 → 관리
        add(pg,'today','^위생 샤워기 헤드 시험')
        t=find(pg,'샤워기 헤드 시험');ok(t and t['list']==hid and t['care'],f'[{w}] ^위생 으로 적으면 위생 목록 + 관리',t)
        # ⑤ 관리 화면에서 ^personal 직접 적으면 그 목록이 이김(관리는 그대로)
        add(pg,'care','^personal 직접고름 시험')
        t=find(pg,'직접고름 시험');ok(t and t['list']==pers and t['care'],f'[{w}] 관리 화면에서도 ^personal 을 적으면 그 목록이 이김',t)
        # ⑥ 위생 목록에서 적되 주기를 직접 적으면(%14) 그 주기
        add(pg,'l:'+hid,'환풍구 닦기 시험 %14')
        t=find(pg,'환풍구 닦기 시험');rep=pg.evaluate("(()=>{const t=Object.values(TASKS).find(x=>x.title==='환풍구 닦기 시험');return t&&t.rep&&t.rep.i})()")
        ok(t and t['care'] and rep==14,f'[{w}] %14 를 직접 적으면 그 주기 그대로(% 중복 없음)',[t,rep])
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()

    # ② 끝낸 관리 묶음 칩 (PC·폰)
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{const mk=(n)=>{const t=newTask({title:n,list:'inbox'});careOn77(t,7);t.due=midKey68();saveTask(t);return t};
          window.__ids=['묶음 거울','묶음 싱크대','묶음 후드'].map(n=>mk(n).id);window.__ids.forEach(id=>completeTask(TASKS[id]));
          const one=newTask({title:'일반 끝낸 칩',list:'inbox'});one.due=midKey68();saveTask(one);completeTask(TASKS[one.id]);
          location.hash='cal';render()}""");pg.wait_for_timeout(900)
        pg.evaluate("(()=>{C.ui.cal.mode='week';ui.calAnchor=midKey68();ui.calSel=midKey68();save('config');renderCal()})()");pg.wait_for_timeout(900)
        n=pg.evaluate("document.querySelectorAll('#calPane .b173').length")
        ok(n>=1,f'[{w}] 시간표 종일 칸에 끝낸 관리 묶음 칩이 보임',n)
        txt=pg.evaluate("(document.querySelector('#calPane .b173')||{}).textContent||''")
        ok('3개' in txt and '✓' in txt,f'[{w}] 칩에 ✓와 몇 개 했는지(3개)가 적힘',txt)
        left=pg.evaluate("[...document.querySelectorAll('#calPane .dd84')].map(x=>x.textContent).join('|')")
        ok('묶음 거울' not in left and '묶음 싱크대' not in left,f'[{w}] 묶은 관리는 낱개 칩으로 안 남음',left)
        ok('일반 끝낸 칩' in left,f'[{w}] 관리 아닌 끝낸 칩은 그대로 낱개',left)
        ok(pg.evaluate("(()=>{const e=document.querySelector('#calPane .b173');const s=getComputedStyle(e);return /line-through/.test(s.textDecorationLine)&&s.borderTopStyle==='dashed'||s.outlineStyle==='dashed'})()"),f'[{w}] 칩이 ✓ + 점선 + 취소선(끝낸 칩 규칙)')
        pg.evaluate("document.querySelector('#calPane .b173').click()");pg.wait_for_timeout(400)
        rows=pg.evaluate("[...document.querySelectorAll('#sheetC [data-o173]')].map(x=>x.textContent)")
        ok(len(rows)==3 and any('묶음 후드' in r for r in rows),f'[{w}] 누르면 뭘 했는지 3줄 목록 창',rows)
        pg.evaluate("document.querySelector('#sheetC [data-o173]').click()");pg.wait_for_timeout(500)
        ok(pg.evaluate("!!document.querySelector('#sheetC #tsTitle')"),f'[{w}] 목록의 이름을 누르면 그 할 일 상세가 열림')
        pg.evaluate("closeSheet()");pg.wait_for_timeout(300)
        # 한 개뿐이면 묶지 않음
        pg.evaluate("()=>{window.__ids.slice(1).forEach(id=>{const t=TASKS[id];removeEntry(dateKey(),(DAYS[dateKey()].entries.find(e=>e.tid===id)||{}).id)});render()}");pg.wait_for_timeout(700)
        ok(pg.evaluate("document.querySelectorAll('#calPane .b173').length")==0,f'[{w}] 끝낸 관리가 한 개뿐이면 묶지 않고 이름이 그대로 보임')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()

    # ③ 메모 ☐ 체크박스로 (원문 칸·라이브 칸)
    for w in (1400,390):
        for raw in (True,False):
            b,pg=run(pw,w,900,pre="try{localStorage.setItem('hq-nraw168','%s')}catch(e){}"%('1' if raw else '0'));closepops(pg);errs.clear()
            pg.evaluate("""()=>{const t=newTask({title:'메모 체크 시험',list:'inbox'});t.note='사과\\n- 배\\n귤\\n\\n포도';saveTask(t);window.__tid=t.id;location.hash='tasks';render()}""");pg.wait_for_timeout(400)
            pg.evaluate("openTaskSheet(__tid)");pg.wait_for_timeout(700)
            tag='원문' if raw else '라이브'
            ok(pg.evaluate("!!document.querySelector('#sheetC [data-chk167]')"),f'[{w}·{tag}] 서식 상자에 ☐ 체크박스로 단추가 있음')
            if raw:
                pg.evaluate("()=>{const ta=document.getElementById('tsNote');ta.focus();ta.setSelectionRange(0,ta.value.length)}")
            else:
                pg.evaluate("()=>{const R=document.getElementById('lv168');R.focus();getSelection().selectAllChildren(R)}")
            pg.wait_for_timeout(200)
            pg.evaluate("document.querySelector('#sheetC [data-chk167]').click()");pg.wait_for_timeout(500)
            v=pg.evaluate("document.getElementById('tsNote').value")
            ok(v=='- [ ] 사과\n- [ ] 배\n- [ ] 귤\n\n- [ ] 포도',f'[{w}·{tag}] 고른 줄 앞에 - [ ] (점 목록은 [ ]만 더함 · 빈 줄은 건너뜀)',repr(v))
            # 다시 누르면 풀림(고른 범위 그대로)
            if raw:
                pg.evaluate("()=>{const ta=document.getElementById('tsNote');ta.focus();ta.setSelectionRange(0,ta.value.length)}")
            else:
                pg.evaluate("()=>{const R=document.getElementById('lv168');R.focus();getSelection().selectAllChildren(R)}")
            pg.evaluate("document.querySelector('#sheetC [data-chk167]').click()");pg.wait_for_timeout(500)
            v=pg.evaluate("document.getElementById('tsNote').value")
            ok(v=='사과\n배\n귤\n\n포도',f'[{w}·{tag}] 다시 누르면 전부 글로 풀림(토글)',repr(v))
            pg.wait_for_timeout(700)
            saved=pg.evaluate("TASKS[__tid].note")
            ok(saved=='사과\n배\n귤\n\n포도',f'[{w}·{tag}] 저장됨',repr(saved))
            ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}·{tag}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
