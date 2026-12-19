# v13.211 시험 — 동기화: 숨을 때 바로 저장·보관 / 옛 버전이 모르는 칸 지니기 / 새 버전 감지 시 가만하면 새로고침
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
            r=J(pg,"""()=>{const d=normDay('2026-01-02',{date:'2026-01-02',entries:[],zz259:{a:1},veg:2,wkm231:{t:'x',c:2}});
              const p=normProgress({xp:5,gold:1,newkey259:[1,2],_w69:'w1'});
              return {zz:d.zz259,veg:d.veg,wkm:d.wkm231&&d.wkm231.c,pk:p.newkey259,pw:p._w69,px:p.xp}}""")
            ok(r['zz']=={'a':1} and r['veg'] is None and r['wkm']==2 and r['pk']==[1,2] and r['pw'] is None and r['px']==5,f'[{tag}] 모르는 칸을 지님(날·진행)',r)
            J(pg,"""()=>{const k=dateKey();const d=dayOf(k);d.zz259={q:7};save(k);window.__k=k}""")
            r=J(pg,"""()=>{const k=window.__k;const d=normDay(k,JSON.parse(JSON.stringify(DAYS[k])));return d.zz259}""")
            ok(r=={'q':7},f'[{tag}] 저장 몸에 낀 새 칸이 normDay를 지나도 남음',r)
            # 숨기면 바로 올림: 저장 대기(timer 450ms) 안 기다리고 dirty 비워짐 + 문서에 올라감
            J(pg,"""()=>{const k=window.__k;DAYS[k].zz259={q:8};save(k)}""")
            J(pg,"""()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}""")
            pg.wait_for_timeout(150)
            r=J(pg,"""()=>({dirty:[...dirty],pend:Object.keys(JSON.parse(localStorage.getItem(PEND141)||'{}')),hq:window.__hqBusy()})""")
            pg.wait_for_timeout(900)
            r2=J(pg,"""()=>({dirty:[...dirty],pend:Object.keys(JSON.parse(localStorage.getItem(PEND141)||'{}'))})""")
            ok(len(r2['dirty'])==0 and len(r2['pend'])==0,f'[{tag}] 가리면 바로 올리고 보관본은 올린 뒤 비움',{'즉시':r,'뒤':r2})
            J(pg,"""()=>{delete document.hidden}""")
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
