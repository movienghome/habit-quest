# v13.209 시험 — 🔢 횟수 옵션이 있는 나쁜 카드(포른): 옵션 안 고른 기록은 데미지 0, 백·3번째 폰&패스트만 데미지
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    for W,H in [(1400,900),(390,844)]:
        b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
        import json
        r=json.loads(pg.evaluate("""()=>{C.actions.push({id:'p336',name:'포른',type:'bad',area:'mind',cond:5,gold:0,xp:0,opts:[{id:'o1',name:'백',cond:20},{id:'o2',name:'폰 & 패스트',cond:20,cn:{p:'w',n:2}}]});save('config');
          const a=C.actions.find(x=>x.id==='p336');const o=[];for(let i=0;i<4;i++){const e=actEntry(a,{});o.push([e.vid||null,e.type,e.cond,e.mult||null]);applyEntry(today(),e)}
          const e2=actEntry(a,{vid:'o1'});o.push([e2.vid,e2.type,e2.cond,e2.mult||null]);return JSON.stringify(o)}"""))
        ok(r[0][2]==0 and r[1][2]==0 and r[0][3] is None,'옵션 안 고른 1·2번째는 점수 0·배수 없음',r)
        ok(r[2][0]=='o2' and r[2][2]<0 and r[3][0]=='o2','주 3번째부터 폰&패스트 데미지',r)
        ok(r[4][0]=='o1' and r[4][2]<0,'백을 직접 고르면 데미지',r)
        # 기록 창으로 옵션 안 누르고 저장 — 점수 0
        pg.evaluate("()=>{DAYS[today().date].entries=(DAYS[today().date].entries||[]).filter(e=>e.aid!=='p336')}")
        pg.evaluate("()=>doAction(C.actions.find(a=>a.id==='p336'))");pg.wait_for_timeout(400)
        pg.evaluate("()=>{document.querySelectorAll('#sheetC [data-sopt]').forEach(b=>{if(b.getAttribute('aria-pressed')==='true')b.click()})}")
        pg.wait_for_timeout(200)
        s=pg.evaluate("()=>({sel:(document.querySelector('#sheetC [data-sopt][aria-pressed=\"true\"]')||{dataset:{}}).dataset.sopt||null,txt:document.querySelector('#sheetC').innerText.slice(-300)})");print(s)
        b.close()
print('FAILS',len(FAILS),FAILS)
