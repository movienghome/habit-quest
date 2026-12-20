"""v13.228 — 끼니 메뉴 이름 바꾸기 · 최근 메뉴 지우기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.dayStart=0;const k=dateKey(),c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;C.mc190=null;return k}"""
MK="""(m)=>{const k=dateKey(),c=ml80cfg();c.on=1;setMenu80(k,'d',m);let t=TASKS['ml80_'+k+'_d'];
 if(!t){t=newTask({title:title80('d',k),due:k,time:'18:30',dur:50});t.id='ml80_'+k+'_d';t.ml80=1;t.ms80='d';t.md80=k;t.mt80='18:30';t.dupok65=1;saveTask(t)}else{t.title=title80('d',k);saveTask(t)}
 delete (C.ms190||{})[k+'_d'];render();mealItem80(TASKS['ml80_'+k+'_d']);return k}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    # --- 끼니 메뉴 이름 바꾸기 ---
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(400);pg.evaluate(SEED)
    pg.evaluate(MK,'라면 ×2 / 두유');pg.wait_for_timeout(500)
    pg.evaluate("()=>{const k=dateKey();const d=dayOf(addDays(k,-3));d.ml190=[{id:'p1',m:'d',t:'19:00',g:[],mn:'라면 / 신라면 ×3'}];C.ms190=C.ms190||{};C.ms190[addDays(k,-3)+'_d']={main:['라면']};C.meal80.menu[addDays(k,-5)]={d:'라면 ×2 / 김치'};save(addDays(k,-3))}")
    pg.click('#sheetC .pk190 [data-pkc="main"]');pg.wait_for_timeout(200)
    pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(200)
    pg.evaluate("()=>{const c=mc190=C.mc190;const m=C.mc190.find(z=>z.id==='main');if(!m.items.includes('라면'))m.items.push('라면')}") if False else None
    pg.evaluate("()=>{const m=C.mc190.find(z=>z.id==='main');if(!m.items.includes('라면')){m.items.push('라면')}}");
    pg.click('#sheetC .pk190 [data-pkc="main"]') if False else None
    pg.evaluate("()=>render()") if False else None
    # 메인 구역 열린 채 칩 다시 그리기 위해 ✎ 토글
    pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(100);pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(200)
    pg.click('#sheetC .pk190 .pi [data-pki="라면"]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .tg190 [data-rn190]')"),tag+' ✎ 편집 줄에 ✏ 이름 바꾸기')
    pg.click('#sheetC .tg190 [data-rn190]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .tg190 [data-rni190]')"),tag+' 이름 칸 열림')
    pg.fill('#sheetC .tg190 [data-rni190]','신라면');pg.press('#sheetC .tg190 [data-rni190]','Enter');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .tg190 [data-rni190]')"),tag+' Enter는 창을 안 닫음')
    pg.click('#sheetC .tg190 [data-rno190="past"]');pg.wait_for_timeout(300)
    r=pg.evaluate("()=>{const k=dateKey();return {list:C.mc190.find(z=>z.id==='main').items.join(','),cur:menuOf80(k,'d'),past:dayOf(addDays(k,-3)).ml190[0].mn,slot:JSON.stringify(C.ms190[addDays(k,-3)+'_d']),menu:C.meal80.menu[addDays(k,-5)].d,hid:(C.mh190||[]).join(',')}}")
    ok('신라면' in r['list'] and '라면,' not in (r['list']+',') .replace('신라면','') ,tag+' 후보 목록 이름 바뀜',r['list'])
    ok(r['cur'].startswith('신라면 ×2'),tag+' 지금 끼니 수량 유지',r['cur'])
    ok(r['past']=='신라면 / 신라면 ×3',tag+' 지난 기록 바뀜',r['past'])
    ok('신라면' in r['slot'] and r['menu']=='신라면 ×2 / 김치',tag+' 칸·식단표도 바뀜',(r['slot'],r['menu']))
    # 앞으로만
    pg.click('#sheetC .tg190 [data-rn190]');pg.fill('#sheetC .tg190 [data-rni190]','진라면');pg.click('#sheetC .tg190 [data-rno190="new"]');pg.wait_for_timeout(300)
    r=pg.evaluate("()=>{const k=dateKey();return {list:C.mc190.find(z=>z.id==='main').items.join(','),past:dayOf(addDays(k,-3)).ml190[0].mn,cur:menuOf80(k,'d')}}")
    ok('진라면' in r['list'] and r['past']=='신라면 / 신라면 ×3' and r['cur'].startswith('진라면'),tag+' 앞으로만: 목록·지금 끼니만',r)
    # --- 최근 메뉴 지우기 ---
    pg.evaluate("()=>{const d=dayOf(addDays(dateKey(),-1));d.ml190=[{id:'q1',m:'l',t:'12:00',g:[],mn:'떡볶이'}];save(addDays(dateKey(),-1))}")
    pg.click('#sheetC .tg190 [data-tgx]');pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(100);pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(200)
    has=pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 .pi [data-pki=\"떡볶이\"]')")
    ok(has,tag+' 최근 메뉴 떡볶이 칩 보임')
    if has:
        pg.click('#sheetC .pk190 .pi [data-pki="떡볶이"]');pg.wait_for_timeout(200)
        ok(pg.evaluate("()=>!!document.querySelector('#sheetC .tg190')"),tag+' 최근 칩도 편집 줄이 뜸')
        pg.click('#sheetC .tg190 [data-tgd]');pg.wait_for_timeout(300)
        ok(not pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 .pi [data-pki=\"떡볶이\"]')"),tag+' 🗑 하면 최근에서 사라짐')
        ok(pg.evaluate("()=>(C.mh190||[]).includes('떡볶이')&&dayOf(addDays(dateKey(),-1)).ml190[0].mn==='떡볶이'"),tag+' 기록은 그대로·숨김 목록에 기록')
    ok(not [e for e in errs if 'PAGEERR' in e],tag+' 페이지 오류 없음',errs[:3])
    b.close()
print('FAILS',len(F),F)
