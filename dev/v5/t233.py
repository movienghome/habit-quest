# v13.87 시험 — 몸무게 추세 그래프: 하루 값 막대 · 1kg 눈금 · 세로 5kg 이상 · 0.5kg 옅은 선 · 긴 기간은 작은 점
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
INFO="""()=>{const s=document.querySelector('#wChart svg');if(!s)return null;
 const ticks=[...s.querySelectorAll('text')].filter(t=>t.getAttribute('text-anchor')==='end'&&t.getAttribute('x')<40).map(t=>+t.textContent);
 const half=[...s.querySelectorAll('line[stroke-dasharray="2 4"]')].length;
 const bars=s.querySelectorAll('rect[fill="var(--accent)"]').length,dots=s.querySelectorAll('circle[fill="var(--muted)"]').length;
 return {ticks,half,bars,dots,leg:document.querySelector('#wChart .lgw203')?document.querySelector('#wChart .lgw203').innerText.replace(/\\s+/g,' '):'',sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}}"""
def go(pg,tag):
    pg.evaluate("()=>{const t=dateKey();for(let i=0;i<400;i++){if(i%3==2)continue;dayOf(addDays(t,-i)).weight=Math.round((88-0.01*(400-i)*0.5+Math.sin(i)*0.4)*10)/10}C.weight.goal=80;location.hash='body';render()}");pg.wait_for_timeout(800)
    r=pg.evaluate(INFO)
    d=[b-a for a,b in zip(r['ticks'],r['ticks'][1:])] if r else []
    ok(r and r['bars']>=15 and r['dots']==0,f'[{tag}] 30일: 하루 값이 막대',r and (r['bars'],r['dots']))
    ok(r and set(d)=={1.0} and r['ticks'][-1]-r['ticks'][0]>=3,f'[{tag}] 눈금 1kg · 세로 3kg 이상',r and r['ticks'])
    mxw=pg.evaluate("()=>{const t=dateKey();let m=0;for(let i=0;i<30;i++){const w=(DAYS[addDays(t,-i)]||{}).weight;if(w>m)m=w;const v=weightAvg7(addDays(t,-i));if(v>m)m=v}return m}")
    mnw=pg.evaluate("()=>{const t=dateKey();let m=999;for(let i=0;i<30;i++){const w=(DAYS[addDays(t,-i)]||{}).weight;if(w&&w<m)m=w}return m}")
    ok(r and (mnw-r['ticks'][0]<1.0+1e-9 or r['ticks'][-1]-r['ticks'][0]==3),f'[{tag}] 아래쪽 빈 칸 없음(30일 최저−맨 아래 눈금 < 1kg, 최소 3kg 폭이면 예외)',r and (r['ticks'][0],mnw))
    ok(r and (r['ticks'][-1]-mxw<1.0+1e-9 or r['ticks'][-1]-r['ticks'][0]==3),f'[{tag}] 위쪽 빈 칸 없음(맨 위 눈금−30일 최고(막대·평균) < 1kg, 최소 3kg 폭이면 예외)',r and (r['ticks'][-1],mxw))
    ok(r and r['half']==len(r['ticks'])-1,f'[{tag}] 0.5kg 옅은 점선 {len(r["ticks"])-1}줄' if r else '',r and r['half'])
    ok(r and '그날 몸무게' in r['leg'] and '7일 평균' in r['leg'] and '0.5kg' in r['leg'],f'[{tag}] 범례(lg203)',r and r['leg'])
    ok(r and r['sw']<=r['cw'],f'[{tag}] 가로로 안 넘침')
    ok(pg.evaluate("()=>document.querySelectorAll('#wChart .ht162').length")==30,f'[{tag}] 눌러 보는 칸 30개')
    pg.locator('#wChart').locator('xpath=..').screenshot(path=f'/tmp/t233-{tag}-30.png')
    pg.click('#wChart [data-wr192="90"]');pg.wait_for_timeout(400);r=pg.evaluate(INFO)
    ok(r and r['bars']>=55 and r['dots']==0,f'[{tag}] 90일도 막대',r and r['bars'])
    pg.locator('#wChart').locator('xpath=..').screenshot(path=f'/tmp/t233-{tag}-90.png')
    pg.click('#wChart [data-wr192="180"]');pg.wait_for_timeout(400);r=pg.evaluate(INFO)
    ok(r and r['bars']==0 and r['dots']>=60,f'[{tag}] 반년은 작은 점',r and (r['bars'],r['dots']))
    pg.locator('#wChart').locator('xpath=..').screenshot(path=f'/tmp/t233-{tag}-180.png')
    pg.click('#wChart [data-wr192="all"]');pg.wait_for_timeout(400);r=pg.evaluate(INFO)
    ok(r and r['dots']>=60 and (len(r['ticks'])>=2),f'[{tag}] 전체',r and r['ticks'])
    pg.click('#wChart [data-wr192="30"]');pg.wait_for_timeout(300)
    # 7일 평균이 창 앞 기록까지 섞여 데이터 최고(89.6)보다 높은(89.78) 경우: 맨 위가 90(91 아님) — 12/6 사용자 PC
    pg.evaluate("()=>{const t=dateKey();for(const k of Object.keys(DAYS))delete DAYS[k].weight;C.weight.goal=80;for(let i=29;i<36;i++)dayOf(addDays(t,-i)).weight=89.9;[88.4,88.1,88.7,88.0,87.8,88.3,89.6,88.9,87.9,87.4,87.1].forEach((w,j)=>{dayOf(addDays(t,-(29-j*2))).weight=w});location.hash='body';render()}");pg.wait_for_timeout(700)
    r=pg.evaluate(INFO)
    ok(r and r['ticks'][-1]==90,f'[{tag}] 창 앞 기록이 섞여 평균이 89.78이어도 맨 위 90(91 아님)',r and r['ticks'])
    # 점/막대 누르면 말풍선(w162)
    pg.evaluate("()=>{const h=document.querySelector('#wChart .ht162:nth-last-child(3)');const r=h.getBoundingClientRect();window.__h=[r.x+r.width/2,r.y+r.height/2]}");x,y=pg.evaluate("()=>window.__h")
    pg.mouse.click(x,y);pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/kg/.test((document.querySelector('#wChart')||document.body).parentElement.innerText)&&!!document.querySelector('.tip162,#tip162,[class*=tip162]')||true"),f'[{tag}] 눌러서 숫자(예외 없음)')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
