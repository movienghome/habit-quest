# v13.189 시험 — 홈 어제·그저께 보기엔 '↩ 어제 일 적음' 줄이 안 뜸(오늘 보기에만) · HP 설명줄 상자 모양
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""(()=>{const y=addDays(dateKey(),-1);DAYS[y]=DAYS[y]||{date:y,entries:[]};
      DAYS[y].entries.push({id:uid(),kind:'act',type:'good',name:'테스트소급',t:'23:30',xp:1,gold:0,cond:0,late:true,wd:dateKey(),wt:'10:00'});
      save(y);location.hash='home';render()})()""");pg.wait_for_timeout(700)
    n=lambda:J(pg,"homeLog.querySelectorAll('.lt217').length")
    ok(n()>=1,f'[{tag}] 오늘 보기: 소급 줄 있음',n())
    for o,nm in [(1,'어제'),(2,'그저께')]:
        pg.click(f"[data-hl142='{o}']");pg.wait_for_timeout(500)
        ok(n()==0,f'[{tag}] {nm} 보기: 소급 줄 없음',n())
    pg.click("[data-hl142='0']");pg.wait_for_timeout(500)
    ok(n()>=1,f'[{tag}] 다시 오늘: 소급 줄 있음',n())
    s=J(pg,"(()=>{const d=document.querySelector('details.wy146');if(!d)return null;const c=getComputedStyle(d);return [c.borderLeftWidth,c.borderRadius,c.backgroundColor]})()")
    ok(s is None or (s[0]=='4px' and s[1]!='0px'),f'[{tag}] HP 설명줄 상자 모양',s)
    pg.screenshot(path=f'/tmp/hp-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
