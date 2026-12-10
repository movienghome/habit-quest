# v13.117 시험 — 몸 그래프: 열 때 기기 사본(일부)만 온 동안엔 그림을 숨김(부분 그림 버벅임 없음) · 서버 확인 뒤 전체 · 목표선 그래프 밖 값 · 먹기·잠·움직임 막대 값
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
INFO="""()=>{const w=document.getElementById('wChart'),t=document.getElementById('tr192'),s=document.getElementById('wStats');
 const cs=e=>e?getComputedStyle(e).visibility:null;
 return {w:cs(w),t:cs(t),s:cs(s),bars:w?w.querySelectorAll('svg rect[fill="var(--accent)"]').length:-1,partial:window.daysPartial216&&daysPartial216(),
  stat:s?s.innerText.replace(/\\s+/g,' '):''}}"""
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        pg.evaluate("()=>{const t=dateKey();for(let i=0;i<40;i++){if(i%3==2)continue;const d=dayOf(addDays(t,-i));d.weight=Math.round((88-0.02*(40-i)+Math.sin(i)*0.4)*10)/10;save(addDays(t,-i))}C.weight.goal=80;save('config')}")
        pg.wait_for_timeout(1500)
        store={k:v for k,v in json.loads(dump(pg))}
        cut=pg.evaluate("()=>addDays(dateKey(),-9)")
        b.close()
        b,pg=run(pw,W,H,store=store,pre="window.__staleD={from:%s,ms:6500};location.hash='body';"%json.dumps(cut))
        r=pg.evaluate(INFO)
        ok(r['partial'] is True,f'[{tag}] 서버 확인 전: 부분 데이터 상태로 침',r)
        ok(r['w']=='hidden' and r['t']=='hidden' and r['s']=='hidden',f'[{tag}] 서버 확인 전: 그래프·네 칸·추세 칸 숨김',r)
        pg.wait_for_timeout(5200)
        r=pg.evaluate(INFO)
        ok(r['partial'] is False and r['w']=='visible' and r['t']=='visible' and r['s']=='visible',f'[{tag}] 서버 확인 뒤 보임',r)
        ok(r['bars']>=18,f'[{tag}] 전체 기록(막대 18개 이상, 부분이면 8개)으로 한 번에 그려짐',r['bars'])
        g=pg.evaluate("""()=>{const s=document.querySelector('#wChart svg'),vb=s.viewBox.baseVal;const pr=58;
          const tx=[...s.querySelectorAll('text')].filter(t=>/^(🎯|주 )/.test(t.textContent)).map(t=>[t.textContent,+t.getAttribute('x'),vb.width]);
          const ls=[...s.querySelectorAll('line[stroke-dasharray]')].filter(l=>l.getAttribute('stroke')==='var(--good)').map(l=>+l.getAttribute('x2'));
          return {tx,ls,w:vb.width}}""")
        ok(g['tx'] and all(x>=g['w']-58 for _,x,_ in g['tx']),f'[{tag}] 목표 값 글자가 그래프 오른쪽 바깥',g)
        ok(g['ls'] and all(x>=g['w']-58+4 for x in g['ls']),f'[{tag}] 목표 점선이 그래프 바깥까지',g)
        v=pg.evaluate("()=>[...document.querySelectorAll('#tr192 .vl216')].map(e=>e.textContent)")
        ok(len(v)>=8,f'[{tag}] 먹기·잠·움직임·몸무게 막대 위 값',v[:12])
        ok(pg.evaluate("()=>document.querySelectorAll('#tr192 .gv216').length")==1,f'[{tag}] 몸무게 목표 값 글자')
        ok(pg.evaluate("()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth"),f'[{tag}] 가로로 안 넘침')
        pg.locator('#wChart').locator('xpath=..').screenshot(path=f'/tmp/t250-{tag}-w.png')
        pg.locator('#tr192').screenshot(path=f'/tmp/t250-{tag}-t.png')
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
