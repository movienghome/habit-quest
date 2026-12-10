"""v13.99 — 식사 메뉴 구역별 보기·끌어 옮기기·구역마다 ＋ 등록·같은 메뉴 여러 구역"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.dayStart=0;const k=dateKey(),c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;C.mc190=null;mc190reset&&0;return k}""".replace("mc190reset&&0;","")
MK="""(m)=>{const k=dateKey(),c=ml80cfg();c.on=1;setMenu80(k,'d',m);let t=TASKS['ml80_'+k+'_d'];
 if(!t){t=newTask({title:title80('d',k),due:k,time:'18:30',dur:50});t.id='ml80_'+k+'_d';t.ml80=1;t.ms80='d';t.md80=k;t.mt80='18:30';t.dupok65=1;saveTask(t)}else{t.title=title80('d',k);saveTask(t)}
 delete (C.ms190||{})[k+'_d'];render();mealItem80(TASKS['ml80_'+k+'_d']);return k}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(400);pg.evaluate(SEED)
    pg.evaluate(MK,'낫또순두부 / 된장찌개 / 잡곡밥 / 두부조림 / 김치');pg.wait_for_timeout(500)
    S="#sheetC .pk190"
    rows=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .pk190 .sec190')].map(r=>r.querySelector('.sn').textContent+':'+[...r.querySelectorAll('.c')].map(c=>c.dataset.pkv).join('+'))")
    ok(rows[:3]==['식전:낫또순두부','메인:된장찌개+잡곡밥','사이드:두부조림'] and rows[3]=='기타:김치',tag+' 메뉴가 구역별 줄로 보임',rows)
    ok(pg.evaluate("()=>{const i=document.getElementById('m80mi');return i.getBoundingClientRect().width<=2}"),tag+' 한 줄 글 칸은 숨김')
    # 끌어서 사이드 → 식후
    def box(sel):return pg.evaluate("(s)=>{const e=document.querySelector(s);e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+(r.width>40?20:r.width/2),r.y+r.height/2]}",sel)
    a=box(S+' .c[data-pkv="두부조림"] .h');z=pg.evaluate("()=>{const r=document.querySelector('#sheetC .pk190 [data-pks=post]').getBoundingClientRect();return [r.x+30,r.y+r.height/2]}")
    pg.mouse.move(*a);pg.mouse.down();pg.mouse.move(a[0]+5,a[1]+10,steps=3);pg.mouse.move(z[0],z[1],steps=8)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 [data-pks=post].drop')"),tag+' 끄는 중 식후 칸이 열림')
    pg.mouse.up();pg.wait_for_timeout(300)
    rows=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .pk190 .sec190')].map(r=>r.querySelector('.sn').textContent+':'+[...r.querySelectorAll('.c')].map(c=>c.dataset.pkv).join('+'))")
    ok('식후:두부조림' in rows and not any(x.startswith('사이드:') for x in rows),tag+' 두부조림이 식후로 옮겨짐',rows)
    ok(pg.evaluate("()=>{const k=dateKey();return JSON.stringify(C.ms190[k+'_d'].post)==='[\"두부조림\"]'&&C.mc190.find(c=>c.id==='side').items.includes('두부조림')&&!C.mc190.find(c=>c.id==='post').items.includes('두부조림')}"),tag+' 이 끼니만 바뀜(기본 구역 목록은 그대로)')
    ok(pg.evaluate("()=>menuOf80(dateKey(),'d').split(' / ').includes('두부조림')"),tag+' 식단표 글자도 맞춰짐')
    # 같은 메뉴를 다른 구역에도 등록
    pg.click(S+' [data-pkc=post]');pg.wait_for_timeout(150);pg.fill(S+' [data-pkq]','낫또');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>[...document.querySelectorAll('#sheetC .pk190 [data-pkn]')].some(b=>/식전에 있음/.test(b.textContent))"),tag+' 식후에서 찾으면 \'식전에 있음\' 칩')
    pg.click(S+' [data-pkn="낫또순두부"]');pg.wait_for_timeout(250);
    ok(pg.evaluate("()=>{const k=dateKey();return C.mc190.find(c=>c.id==='post').items.includes('낫또순두부')&&C.mc190.find(c=>c.id==='pre').items.includes('낫또순두부')&&C.ms190[k+'_d'].post.includes('낫또순두부')&&C.ms190[k+'_d'].pre.includes('낫또순두부')}"),tag+' 식전·식후 양쪽 목록에 있고 이 끼니에도 두 구역')
    ok(pg.evaluate("()=>menuOf80(dateKey(),'d').split(' / ').filter(x=>x==='낫또순두부').length===1"),tag+' 식단표 글자엔 한 번만')
    pg.fill(S+' [data-pkq]','');pg.wait_for_timeout(200)
    # × 로 빼기
    pg.click(S+' [data-pks=post] .c[data-pkv="두부조림"] [data-pkd]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>!menuOf80(dateKey(),'d').includes('두부조림')"),tag+' × 로 메뉴에서 뺌')
    if tag=='폰':pg.evaluate("()=>document.querySelector('#sheetC .pk190').scrollIntoView({block:'center'})");pg.screenshot(path='/tmp/t240-filled.png')
    # 빈 끼니에서 새로 등록
    pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(200);pg.evaluate(MK,'');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>document.querySelectorAll('#sheetC .pk190 .sec190 .add').length===1&&document.querySelectorAll('#sheetC .pk190 .fold190 .add').length===3&&document.querySelectorAll('#sheetC .pk190 .c').length===0"),tag+' 빈 끼니: 메인 ＋ 추가 · 나머지 접힘')
    ok(pg.evaluate("()=>document.querySelectorAll('#sheetC .pk190 .pi [data-pki]').length>=4"),tag+' 빈 끼니: 자주 먹는 메뉴 칩')
    if tag=='폰':pg.screenshot(path='/tmp/t240-empty.png')
    pg.click(S+' [data-pkc=pre]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 [data-pks=pre] [data-pkq]')"),tag+' 식전 ＋ → 그 줄에 입력 칸')
    pg.fill(S+' [data-pkq]','요거트');pg.wait_for_timeout(250);pg.click(S+' [data-pka]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>{const k=dateKey();return C.mc190.find(c=>c.id==='pre').items.includes('요거트')&&C.ms190[k+'_d'].pre[0]==='요거트'&&menuOf80(k,'d')==='요거트'}"),tag+' 새 메뉴 → 식전 목록 등록 + 이 끼니 식전')
    if tag=='폰':pg.screenshot(path='/tmp/t240-add.png')
    # 긴 메뉴 저장
    pg.evaluate("()=>{const k=dateKey();setMenu80(k,'d','가가가가가가가가가가 / 나나나나나나나나나나 / 다다다다다다다다다다 / 라라라라라라라라라라 / 마마마마마마마마마마 / 바바바바바바바바바바 / 사사사사사사사사사사')}")
    ok(pg.evaluate("()=>menuOf80(dateKey(),'d').endsWith('사사사사사사사사사사')"),tag+' 메뉴 글자 한도 60→120(끝 메뉴가 안 잘림)')
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F),F)
