# v13.214 시험 — 100 넘긴 날 초과분 완충(몸·마음, 최대 20점·3일), 막대·HP·칩·HP 창
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
SETUP="""()=>{const td=gk76();const b='2026-11-20';C.f1from101=b;C.f2from102=b;C.f6from175=b;C.f9from261=b;delete C.f9off261;
  const add=(k,area,cond,type)=>{const d=DAYS[k]||(DAYS[k]={date:k,entries:[]});d.entries=d.entries||[];d.entries.push({id:'z'+k+area+cond,kind:'act',type:type||(cond>=0?'good':'bad'),area:area,cond:cond,xp:1,gold:0,name:'시험',t:'10:00'})};
  window.__k=[1,2,3,4,5,6].map(i=>addDays(td,-i));window.__add=add;window.__td=td;
  add(__k[5],'mind',60);add(__k[4],'mind',-30);add(__k[5],'body',45);add(__k[4],'body',-20);
  add(__k[0],'mind',-30);
  add(__k[3],'mind',50);add(__k[2],'mind',-30);}"""
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:
            J(pg,SETUP)
            r=J(pg,"""()=>{const g=(k,a)=>areaValues(DAYS[k])[a];return {d5mind:g(__k[5],'mind'),d4mind:g(__k[4],'mind'),d4body:g(__k[4],'body'),d3mind:g(__k[3],'mind'),d2mind:g(__k[2],'mind'),d0mind:g(__k[0],'mind')}}""")
            ok(r['d5mind']==100,f'[{tag}] 100 넘긴 날 막대는 100에서 멈춤',r)
            ok(r['d4mind']==50,f'[{tag}] 다음 날 −30: 완충 20이 막아 50(시작 60−10)',r)
            ok(r['d2mind']==40,f'[{tag}] 부분 완충: 초과 10 → −30이 40(막은 10)',r)
            ok(r['d0mind']==30,f'[{tag}] 3일 지나 만료되면 완충 없음(30)',r)
            J(pg,"()=>{C.f9off261=1}")
            off=J(pg,"()=>areaValues(DAYS[__k[4]]).mind")
            ok(off==30,f'[{tag}] 끄면(f9off261) 옛 그대로 30',off)
            J(pg,"()=>{delete C.f9off261;C.f9from261=__td}")
            old=J(pg,"()=>areaValues(DAYS[__k[4]]).mind")
            ok(old==30,f'[{tag}] 켠 날 앞의 지난 날은 안 바뀜',old)
            J(pg,"()=>{C.f9from261='2026-11-20';DAYS[addDays(__td,-1)].entries=[];__add(addDays(__td,-1),'mind',60);__add(__td,'mind',-10);location.hash='home';render()}")
            pg.wait_for_timeout(900)
            r2=J(pg,"""()=>{const c=document.querySelector('.bf261');const s=bf261.sim(DAYS[__td]);return {chip:c?c.textContent:null,mind:s.mind,v:areaValues(DAYS[__td]).mind}}""")
            ok(r2['mind']['used']==10 and r2['v']==60 and r2['mind']['left']==10 and ('마음 10' in (r2['chip'] or '')),f'[{tag}] 오늘 마음 피해를 어제 초과분이 막음',r2)
            ib=J(pg,"()=>{const d=infoFor('hp');return !!(d&&d.b&&d.b.includes('bx261'))}")
            ok(ib,f'[{tag}] HP 창 맨 위에 🛡 완충 상자')
        except Exception as e:ok(False,f'[{tag}] 예외',repr(e)[:400])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
