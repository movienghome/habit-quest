# v13.198 시험 — 술 카드 ↔ 끼니 술 태그 ↔ 충동 먹었어요 동기화(w252)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
ST="""(()=>{const d=DAYS[dateKey()],a=alcCard257();return JSON.stringify({card:!!a,cn:(d.entries||[]).filter(e=>e.type==='bad'&&e.aid===(a&&a.id)).map(e=>[e.cond,!!e.au257]),
 meals:(d.ml190||[]).filter(x=>(x.g||[]).includes('alc')).map(x=>[x.m,x.lk257||'']),food:(d.food||{}).ml171c||0,P:P.gold})})()"""
def S(pg):return json.loads(J(pg,ST))
def go(pg,tag):
    pg.wait_for_timeout(2000)
    r=S(pg);ok(r['card'],f'[{tag}] 술 카드 있음',r)
    base=r['P']
    # 1) 카드 → 끼니
    J(pg,"()=>{const a=alcCard257();doAction(a,{direct:true})}".replace('()=>','(()=>')+')()' if False else "(()=>{const a=alcCard257();doAction(a,{direct:true})})()")
    pg.wait_for_timeout(600);r=S(pg)
    ok(len(r['cn'])==1 and not r['cn'][0][1] and r['cn'][0][0]<0,f'[{tag}] 카드 기록은 점수 그대로',r)
    ok(len(r['meals'])==1 and r['meals'][0][1]=='c',f'[{tag}] 끼니에 🍺 술 짝이 생김',r)
    ok(r['food']==0,f'[{tag}] 짝 끼니는 점수(식사 항목)에 안 셈',r)
    # 2) 카드 지우기 → 끼니도 지움
    J(pg,"(()=>{const d=DAYS[dateKey()],e=d.entries.find(e=>e.type==='bad'&&e.aid===alcCard257().id);removeEntry(d.date,e.id)})()")
    pg.wait_for_timeout(600);r=S(pg)
    ok(len(r['cn'])==0 and len(r['meals'])==0,f'[{tag}] 카드를 지우면 짝 끼니도 지워짐',r)
    # 3) 끼니 술 태그 → 카드(점수 0)
    J(pg,"(()=>{const d=DAYS[dateKey()];d.ml190=d.ml190||[];const x={id:uid(),m:'d',t:'20:00',g:['alc'],mn:''};d.ml190.push(x);sync190(d,true);alcMeal257(d.date,null,x);save(d.date)})()")
    pg.wait_for_timeout(600);r=S(pg)
    ok(len(r['cn'])==1 and r['cn'][0][1] and r['cn'][0][0]==0,f'[{tag}] 끼니 술 태그 → 술 카드 0점 짝',r)
    ok(r['food']==1,f'[{tag}] 직접 적은 끼니 술은 식사 점수 그대로(한 번)',r)
    # 4) 짝 카드 지우면 끼니 술 태그도 뺌
    J(pg,"(()=>{const d=DAYS[dateKey()],e=d.entries.find(e=>e.au257);removeEntry(d.date,e.id)})()")
    pg.wait_for_timeout(600);r=S(pg)
    ok(len(r['cn'])==0 and len(r['meals'])==0 and r['food']==0,f'[{tag}] 짝 카드를 지우면 끼니 술도 빠지고 점수 되돌림',r)
    # 5) 충동 술 먹었어요 → 술 카드 + 끼니
    J(pg,"(()=>{const x=add110('f','소주 한잔');window.__iid=DAYS[dateKey()].imp110.slice(-1)[0].id;gave110(window.__iid)})()")
    pg.wait_for_timeout(800);r=S(pg)
    ok(len(r['cn'])==1 and not r['cn'][0][1] and r['cn'][0][0]<0,f'[{tag}] 충동 술 먹었어요 → 술 카드 기록(카드 점수)',r)
    ok(len(r['meals'])==1,f'[{tag}] … 끼니 짝도',r)
    # 6) 되돌리기
    J(pg,"undo110(window.__iid)");pg.wait_for_timeout(800);r=S(pg)
    ok(len(r['cn'])==0 and len(r['meals'])==0,f'[{tag}] 충동 되돌리면 카드·끼니 짝 모두 정리',r)
    # 7) 짝 끼니 지우기 → 카드도
    J(pg,"(()=>{const a=alcCard257();doAction(a,{direct:true})})()");pg.wait_for_timeout(500)
    J(pg,"(()=>{const d=DAYS[dateKey()],x=d.ml190.find(x=>x.lk257);const g=x;d.ml190=d.ml190.filter(y=>y!==x);alcMeal257(d.date,g,null)})()");pg.wait_for_timeout(600);r=S(pg)
    ok(len(r['cn'])==0 and len(r['meals'])==0,f'[{tag}] 짝 끼니를 지우면 카드도 지워짐',r)
    ok(r['P']==base,f'[{tag}] 끝나고 골드 원상',[r['P'],base])
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
