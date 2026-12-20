# v13.224 시험 — 루틴 단계(카드 안 이은)로 한 명상이 같은 이름 카드 통계에 잡힘 + 이미 한 기록 맞춤·되돌리기
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:
            r=J(pg,"""()=>{
              const a={id:'amed265',name:'호흡 명상',type:'good',area:'mind',cond:4,xp:6,gold:2};C.actions.push(a);
              const rt={id:'rmorn265',name:'아침 루틴',xp:10,gold:5,area:'life',steps:[{id:'s1',name:'🧘 호흡 명상',min:5,aid:''},{id:'s2',name:'딴 일 xyz',min:5,aid:''}]};C.routines.push(rt);
              sync62(rt);
              const out={};const st=rt.steps.map(s=>TASKS[s.tid]);out.n=st.length;out.noaid=st.every(t=>!t.aid);
              completeTask(st[0],{direct:true});
              const es=curDay().entries.filter(e=>e.aid==='amed265');
              out.cnt=es.length;out.cond=es[0]&&es[0].cond;out.linked=st[0].aid;
              completeTask(st[1],{direct:true});
              out.other=curDay().entries.filter(e=>e.kind==='task'&&e.tid===st[1].id).length;
              return JSON.stringify(out)}""")
            print(r);o=json.loads(r)
            ok(o['n']==2 and o['noaid'],f'[{tag}] 카드 안 이은 단계 둘')
            ok(o['cnt']==1 and o['cond']==4 and o['linked']=='amed265',f'[{tag}] 명상 단계가 명상 카드 기록으로',r)
            ok(o['other']==1,f'[{tag}] 이름이 다른 단계는 그대로 일반 기록')
            # 이미 한 기록 맞춤
            r2=J(pg,"""()=>{
              const t=Object.values(TASKS).find(x=>x.title==='🧘 호흡 명상'&&x.parent);delete t.aid;
              const y=addDays(dateKey(),-2);const d=dayOf(y);
              d.entries.push({id:'old265',kind:'task',type:'good',name:'🧘 호흡 명상',area:'life',xp:5,gold:1,cond:1,tid:t.id,t:'07:10'});
              rerun265();
              const e=dayOf(y).entries.find(x=>x.id==='old265');
              const a1={aid:e.aid,kind:e.kind,cond:e.cond,area:e.area,xp:e.xp,bk:(C.mig265bk||[]).length};
              const n1=undoMig265();
              const e2=dayOf(y).entries.find(x=>x.id==='old265');
              return JSON.stringify({a1,n1,after:{aid:e2.aid,kind:e2.kind,cond:e2.cond,area:e2.area}})}""")
            print(r2);o=json.loads(r2)
            ok(o['a1']['aid']=='amed265' and o['a1']['kind']=='act' and o['a1']['cond']==4 and o['a1']['area']=='mind' and o['a1']['xp']==5,f'[{tag}] 옛 기록이 카드 기록으로(XP 그대로)')
            ok(o['n1']>=1 and not o['after'].get('aid') and o['after']['kind']=='task' and o['after']['cond']==1,f'[{tag}] 되돌리기로 원래대로')
        except Exception as e:ok(False,'예외',repr(e)[:500])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
