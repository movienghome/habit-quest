"""v13.43 — 12/2 사용자 질문: 취침 시각 카드 옵션 표의 `−` 열·`기준` 칸
 S1 옵션 표 XP 머리글: ▲ 줄이 있으면 'XP'(나쁜 카드여도), ▲ 줄이 없으면 '—'. 판정을 바꾸면 머리글·XP 칸 잠금이 따라 바뀜
 S2 취침 시각 카드: 표에 ⏰(부터~까지)를 정한 줄이 잠든 시각으로 먼저 골라짐(22시 전 · 자정 넘는 24+) · 안 정한 기본 줄은 옛 규칙 그대로 · 🛏 창 저장 → 그 줄로 기록
 S3 편집 창 설명: 기준 설명에 📏 양까지 · 취침 시각 카드에만 잠든 시각 안내
"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    # ---------- S2 (데이터만) ----------
    base=pg.evaluate("""()=>{const a=sleepCard73();return JSON.stringify({id:a.id,ids:a.opts.map(o=>o.id),
      r:['21:30','22:30','23:30','00:30','01:30','02:30','05:00','12:00'].map(t=>[t,lateOpt141(a,t)])})}""")
    import json as J;base=J.loads(base);print('기본',base['r'])
    ok(dict(base['r'])['21:30']=='e0' and dict(base['r'])['23:30']=='e1','S2 기본 규칙: 21:30 → 23시 전(e0) · 23:30 → 자정 전(e1)')
    ok(dict(base['r'])['12:00'] is None,'S2 기본 규칙: 낮 12시는 안 셈')
    r=pg.evaluate("""()=>{const a=sleepCard73();
      a.opts.push({id:'o22',name:'22시 전',tp:'good',xp:10,cond:10,gold:20,from:18,to:22});save('config');
      const g=t=>lateOpt141(a,t);
      const out={a:g('21:30'),b:g('22:30'),c:g('23:30'),d:g('00:30'),e:g('12:00')};
      // 자정 넘는 24+: 'o25' 1시~2시(25~26) 줄을 따로 만들고 기본 s1(1~2시)도 있어도 표에서 앞선 줄이 먼저
      return JSON.stringify(out)}""")
    r=J.loads(r);print(r)
    ok(r['a']=='o22','S2 21:30 잠 → 표에 ⏰18–22를 정한 `22시 전`',r['a'])
    ok(r['b']=='e0','S2 22:30 잠 → ⏰ 안 정한 기본 줄 23시 전(옛 규칙)',r['b'])
    ok(r['c']=='e1','S2 23:30 잠 → 자정 전(옛 규칙)',r['c'])
    ok(r['d']==dict(base['r'])['00:30'],'S2 00:30 잠 → 옛 규칙 그대로',(r['d'],dict(base['r'])['00:30']))
    ok(r['e'] is None,'S2 12:00 잠 → 안 셈',r['e'])
    r2=pg.evaluate("""()=>{const a=sleepCard73(),s=a.opts.find(o=>o.id==='s0');
      s.from=25;s.to=26;save('config');                 // 자정~1시 줄에 ⏰25–26(=새벽 1~2시)을 일부러 정함
      const x={a:lateOpt141(a,'01:30'),b:lateOpt141(a,'00:30')};
      delete s.from;delete s.to;save('config');return JSON.stringify(x)}""")
    r2=J.loads(r2);ok(r2['a']=='s0','S2 24+ 계산: 01:30 → 25.5 → ⏰25–26 줄',r2)
    ok(r2['b']==dict(base['r'])['00:30'],'S2 00:30은 정한 줄 밖이라 옛 규칙(s0 아님일 수 있음)',(r2['b'],dict(base['r'])['00:30']))
    # 🛏 창 저장 → 기록
    e=pg.evaluate("""()=>{const k=gk76(),a=sleepCard73(),d=dayOf(k);d.sl102=d.sl102||{};d.sl102.b='21:30';d.sl102.w='06:30';sleepSync141(k);
      const es=(DAYS[k].entries||[]).filter(e=>e.aid===a.id&&e.sl141==='bt151');return JSON.stringify(es.map(e=>({vid:e.vid,name:e.name,cond:e.cond,gold:e.gold,xp:e.xp})))}""")
    e=J.loads(e);print(e)
    ok(len(e)==1 and e[0]['vid']=='o22' and '22시 전' in e[0]['name'],'S2 🛏 창 21:30 저장 → 22시 전으로 기록',e)
    ok(len(e)==1 and e[0]['cond']==10 and e[0]['gold']==20 and e[0]['xp']>=10,'S2 22시 전의 점수(컨디션 10·골드 20·XP 10 이상 — 회복 배수면 더)가 들어감',e)
    # ---------- S1/S3 편집 창 ----------
    pg.evaluate("()=>{location.hash='edit';render()}");pg.wait_for_timeout(400)
    pg.evaluate("()=>openActionEditor(sleepCard73().id)");pg.wait_for_timeout(500)
    if not pg.locator('#sheetC [data-cr150="0"]').first.is_visible():
        pg.click('#sheetC [data-t95="opts"]');pg.wait_for_timeout(250)
    H=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow.head > span')].map(s=>s.textContent.trim())");print(H)
    ok('XP' in H and '—' not in H,'S1 나쁜 카드지만 ▲ 줄이 있어 머리글이 XP',H)
    X=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow:not(.head)')].map(r=>({tp:(r.querySelector('.tp149b')||{}).textContent,dis:r.querySelector('[data-f=\"xp\"]').disabled}))")
    ok(all((x['tp']=='▲')==(not x['dis']) for x in X),'S1 XP 칸은 ▲ 줄만 열려 있음',X)
    ht=pg.evaluate("()=>(document.querySelector('#sheetC .vtable')||{previousElementSibling:{}}).previousElementSibling.textContent")
    ok('📏 양' in ht and '조건 없음' in ht,'S3 기준 설명에 ⏰·🔢·📏와 "조건 없음"',ht[-160:])
    ok('잠든 시각' in ht and '⏰를 정해야' in ht,'S3 취침 시각 카드엔 잠든 시각 안내',ht[-120:])
    ov=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .cr150t .vrow')].every(r=>r.scrollWidth<=r.clientWidth+2)");ok(ov,'S1 옵션 줄 가로 안 넘침')
    # 판정을 바꾸면(실제 단추): ▲ 줄 셋(0·1·7)을 전부 ▼로 → 머리글 —·XP 칸 전부 잠김, 한 줄을 다시 ▲로 → XP·그 줄만 열림
    def tpTo(i,want):
        for _ in range(4):
            if pg.evaluate(f"()=>document.querySelector('#sheetC [data-tp149=\"{i}\"]').textContent")==want:return True
            pg.click(f'#sheetC [data-tp149="{i}"]');pg.wait_for_timeout(120)
        return False
    ok(all(tpTo(i,'▼') for i in (0,1,7)),'S1 ▲ 줄 셋을 ▼로 돌림')
    H=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow.head > span')].map(s=>s.textContent.trim())")
    ok('—' in H and 'XP' not in H,'S1 ▲ 줄이 없으면 머리글 —',H)
    ok(pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow:not(.head) [data-f=\"xp\"]')].every(x=>x.disabled)"),'S1 XP 칸 전부 잠김')
    ok(tpTo(0,'▲'),'S1 한 줄을 다시 ▲로 돌림')
    H=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow.head > span')].map(s=>s.textContent.trim())")
    ok('XP' in H and '—' not in H,'S1 판정을 ▲로 돌리면 머리글이 XP로 바뀜',H)
    d=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow:not(.head) [data-f=\"xp\"]')].map(x=>x.disabled)");ok(d[0] is False and all(d[1:]),'S1 그 줄 XP 칸만 열림',d)
    # 다른 카드(나쁜 카드 일반)는 그대로 —
    pg.evaluate("""()=>{closeSheet();C.actions.push({id:'q184',name:'시험 나쁜',type:'bad',area:'body',cond:4,gold:0,xp:0,opts:[{id:'p1',name:'조금'},{id:'p2',name:'많이'}]});save('config');openActionEditor('q184')}""");pg.wait_for_timeout(500)
    if not pg.locator('#sheetC [data-cr150="0"]').first.is_visible():
        pg.click('#sheetC [data-t95="opts"]');pg.wait_for_timeout(250)
    H=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .vtable > .vrow.head > span')].map(s=>s.textContent.trim())")
    ok('—' in H and 'XP' not in H,'S1 보통 나쁜 카드는 머리글 —',H)
    ht=pg.evaluate("()=>document.querySelector('#sheetC .vtable').previousElementSibling.textContent")
    ok('잠든 시각' not in ht,'S3 다른 카드엔 잠든 시각 안내 없음')
    b.close()
print('FAILS',len(F),F)
