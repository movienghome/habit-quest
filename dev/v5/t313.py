# v13.185 시험 — 오늘(실제로 한 날) 4타임: 점수 다시 매기기 · 모자란 타임은 정상 점수 · 구슬·통계 맞춤
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    # 예전(타임별 점수 전) 기록 흉내: 카드 기록 2건(첫 건은 구슬 ×3 붙은 할 일 기록) + 구슬 기록 2 + 통계 2
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];delete a.tm240;
      const d=curDay(),k=pget88('-').kinds.find(z=>/시나리오/.test(z.name)),m=pJar88(k);
      const mk=(t,extra)=>Object.assign({kind:'act',type:'good',aid:'g9',name:'시나리오 25분 집필',area:'make',cond:10,gold:10,xp:25,t},extra);
      commit(()=>{applyEntry(d,Object.assign(mk('16:29',{tid:'x1',name:'시나리오',pm205:1,jar:m.jar,mt:m.mt,mn:3,mn67:1})));
        applyEntry(d,{kind:'jar',type:'good',jar:m.jar,mt:m.mt,name:'시나리오 · 시나리오 집필',note:'🍅 시나리오 집필 25분',xp:20,gold:0,t:'16:29'});
        applyEntry(d,mk('17:03',{note:'🍅 시나리오 집필 25분'}));
        applyEntry(d,{kind:'jar',type:'good',jar:m.jar,mt:m.mt,name:'시나리오 · 시나리오 집필',note:'🍅 시나리오 집필 25분',xp:20,gold:0,t:'17:03'})});
      for(let i=0;i<2;i++)pset88().log.push({id:'o'+i,k:k.name,s:1500,f:1,m:1,d:dateKey()});a.tm240=JSON.parse(JSON.stringify(TM240_DEF));save('config');window.__m0=(P.marbles[m.jar]||[]).length;window.__xp0=P.xp}""")
    J(pg,"pOpen88()");pg.wait_for_timeout(400);J(pg,"(()=>{const d=document.querySelector('#sheetC details.p88d');if(d)d.open=true;document.querySelector('#sheetC [data-p242=open]').click()})()");pg.wait_for_timeout(300)
    J(pg,"document.querySelector('#sheetC [data-p242=addtoday]').click()");pg.wait_for_timeout(300)
    s=J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')")
    ok('집필 구슬' in s and '＋' in s,f'[{tag}] 오늘 줄이 표에 나옴(구슬 5=3+1+1 → 문서 4는 −1)',s[-260:])
    J(pg,"document.querySelector('#sheetC [data-p242=fill]').click()");pg.wait_for_timeout(600)
    r=J(pg,"""()=>{const d=curDay();const es=d.entries.filter(e=>e.aid==='g9'&&e.tm240).sort((a,b)=>a.tm240.f-b.tm240.f);const k=pget88('-').kinds.find(z=>/시나리오/.test(z.name)),m=pJar88(k);
      return {tm:es.map(e=>[e.tm240.f,e.tm240.n,e.tm240.mc,e.xp,!!e.jar]),marb:d.entries.filter(e=>e.jar===m.jar&&e.mt===m.mt).reduce((s,e)=>s+(+e.mn||1),0),P:(P.marbles[m.jar]||[]).filter(x=>x===m.mt).length,log:pset88().log.filter(r=>r.d===dateKey()&&r.f===1).length}}""")
    print(r)
    ok(r['tm']==[[1,1,10,30,False],[2,2,5,25,False],[3,4,7,41,True]] or (len(r['tm'])==3 and [x[2] for x in r['tm']]==[10,5,7]),f'[{tag}] 마음 10 · 5 · (3·4번째=4+3)',r['tm'])
    ok(r['marb']==4 and r['P']==4,f'[{tag}] 구슬 4개(기록·병 일치)',[r['marb'],r['P']])
    ok(J(pg,"curDay().entries.filter(e=>e.bk240&&/pm4/.test(e.bk240)).length")==1,f'[{tag}] 오늘 4타임 보너스도 들어옴')
    ok(r['log']==4,f'[{tag}] 뽀모 통계 4타임')
    J(pg,"document.querySelector('#sheetC [data-p242=scan]').click()");pg.wait_for_timeout(300)
    ok('채울 것: 집필 구슬 0 · 뽀모 통계 0' in J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')"),f'[{tag}] 다시 보면 맞음')
    J(pg,"document.querySelector('#sheetC [data-p242=undo]').click()");pg.wait_for_timeout(600)
    r=J(pg,"""()=>{const es=curDay().entries.filter(e=>e.aid==='g9');return {n:es.length,tm:es.filter(e=>e.tm240).length,P:(P.marbles.script||[]).length,xp:P.xp,xp0:window.__xp0}}""")
    ok(r['n']==2 and r['tm']==0 and r['xp']==r['xp0'],f'[{tag}] 되돌리면 처음 상태',r)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
