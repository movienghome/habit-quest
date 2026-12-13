# v13.162 시험 — 러닝 페이스 추세 그래프 (w231 runTrend231)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SEED="""()=>{const mk=(off,seg,wt)=>{const k=addDays(dateKey(),-off);const d=dayOf(k);d.entries=d.entries||[];
  d.entries.push({id:'r'+off,kind:'act',type:'good',name:'운동 · 🏃 유산소',area:'body',cond:8,xp:15,t:'19:00',wk231:{ty:['c'],dur:30,r7:4,ex:[{n:'러닝',ty:'c',s:[],seg,wt}]}});return k};
  const S=(w,r,k)=>[{t:'w',d:300,km:0.4},{t:'r',d:r,km:k},{t:'c',d:300,km:0.4}];
  mk(21,S(0,1500,3.0));mk(18,S(0,1500,3.1));mk(14,S(0,1500,3.25));mk(11,S(0,1500,3.3));mk(7,S(0,1500,3.45));mk(4,S(0,1500,3.6));mk(1,null,{km:4.0,pc:390});renderBody67&&renderBody67()}"""
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);pg.wait_for_timeout(500)
    pg.evaluate("()=>{location.hash='body'}");pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>!document.querySelector('.rtg231')"),nm+' 러닝 기록 없으면 그래프 없음')
    pg.evaluate(SEED);pg.evaluate("()=>{location.hash='body';render()}");pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>!!document.querySelector('#wk231 .rtg231')"),nm+' 러닝 7회 → 그래프 나옴')
    ok(pg.evaluate("()=>document.querySelectorAll('.rtg231 g[data-k]').length")==7,nm+' 점 7개',pg.evaluate("()=>document.querySelectorAll('.rtg231 g[data-k]').length"))
    t=pg.evaluate("()=>document.querySelector('#wk231 .rt231a').innerText")
    ok('6′30″' in t and '빨라졌어요' in t,nm+' 최근 페이스 6′30″(워치값)·빨라짐 문구',t.replace('\n',' '))
    pg.evaluate("()=>document.querySelector('.rtg231 g[data-k]').dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_timeout(500)
    h=pg.evaluate("()=>{const h=document.querySelector('.sh h3');return h?h.innerText:''}")
    ok('💪' in h and '일' in h,nm+' 점 누르면 그날 상세 창',h)
    pg.evaluate("()=>{closeSheet&&closeSheet()}");pg.wait_for_timeout(300);closepops(pg)
    pg.evaluate("()=>{const e=document.querySelector('.rtg231');e.scrollIntoView({block:'center'})}");pg.wait_for_timeout(300)
    if nm=='폰':pg.screenshot(path='/tmp/run-trend-phone.png')
    else:pg.locator('#wk231').screenshot(path='/tmp/run-trend-pc.png')
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
