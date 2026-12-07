# v13.103 시험 — 뽀모도로 알림음 3종 구분·벨소리·설정 칸·바깥 창 새 디자인
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
RENDER="""async()=>{const out={};for(const th of Object.keys(SNDT209)){C.pomo88=C.pomo88||{};C.pomo88.tone=th;C.pomo88.vol='m';out[th]={};
 for(const ev of ['warn','work','brk']){const ac=new OfflineAudioContext(1,44100*8,44100);snd209(ev,true,ac);const buf=await ac.startRendering();const d=buf.getChannelData(0);
  let pk=0,last=0,e=0;for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>pk)pk=a;if(a>.004)last=i;e+=d[i]*d[i]}
  // 영교차율로 대략 높낮이(처음 0.15초)
  let z=0;for(let i=1;i<6600;i++)if((d[i-1]<0)!=(d[i]<0))z++;
  out[th][ev]={pk:+pk.toFixed(3),end:+(last/44100).toFixed(2),rms:+Math.sqrt(e/d.length).toFixed(4),zc:z}}}return out}"""
with sync_playwright() as pw:
  for W,H in((1100,900),(390,800)):
    b,pg=run(pw,W,H)
    R=pg.evaluate(RENDER)
    for th,v in R.items():
        ok(all(0.01<x['pk']<=0.62 for x in v.values()),f'[{W}] {th}: 소리가 있고 너무 크지 않음',{e:x['pk'] for e,x in v.items()})
        ok(v['warn']['end']<1.6 and v['work']['end']>3.0 and v['brk']['end']>3.0,f'[{W}] {th}: 5분 남음은 짧고 두 끝 소리는 김',{e:x['end'] for e,x in v.items()})
        ok(v['warn']['rms']<v['work']['rms'],f'[{W}] {th}: 5분 남음이 끝 소리보다 작음')
    # 사건 멜로디 모양 — 올라감/내려감/같은 음 두 번
    ok(pg.evaluate("(()=>{const w=SNDN209.work.map(x=>x[0]),b=SNDN209.brk.map(x=>x[0]),n=SNDN209.warn.map(x=>x[0]);return w.every((f,i)=>!i||f>w[i-1])&&b.every((f,i)=>!i||f<b[i-1])&&n[0]===n[1]&&n.length==2})()"),f'[{W}] 멜로디: 집중 끝=오름·휴식 끝=내림·5분 남음=같은 음 두 번')
    pg.evaluate("pOpen88()");pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('.p88d:last-of-type, details.p88d:nth-of-type(2)')&&0");
    pg.evaluate("[...document.querySelectorAll('#sheetC details')].forEach(d=>d.open=true)")
    ok(pg.evaluate("!!document.querySelector('[data-s209=tone]')&&document.querySelectorAll('[data-s209p]').length==3"),f'[{W}] 설정에 벨소리·크기·들어보기 3단추')
    pg.select_option('[data-s209=tone]','marimba');pg.wait_for_timeout(300)
    ok(pg.evaluate("C.pomo88.tone==='marimba'"),f'[{W}] 벨소리 저장')
    pg.select_option('[data-s209=vol]','s');pg.wait_for_timeout(200)
    ok(pg.evaluate("C.pomo88.vol==='s'&&document.querySelector('[data-s209=tone]').value==='marimba'"),f'[{W}] 크기 저장·벨소리 선택 유지')
    pg.evaluate("window.__n=0;const _s=snd209;snd209=function(e,f){window.__n++;window.__e=e;return _s.apply(this,arguments)}")
    pg.click('[data-s209p=brk]');ok(pg.evaluate("window.__e==='brk'&&window.__n>=1"),f'[{W}] 들어보기: 휴식 끝',pg.evaluate('[window.__e,window.__n]'))
    # 실제 알림 경로가 사건을 넘기는지
    pg.evaluate("window.__e=0;pRing88('t','b','warn')");ok(pg.evaluate("window.__e==='warn'"),f'[{W}] pRing88 → 사건 소리')
    b.close()
  # 바깥 창(PiP) 새 디자인 — documentPictureInPicture를 팝업 창으로 흉내
  b,pg=run(pw,1100,900)
  pg.evaluate("""()=>{window.documentPictureInPicture={requestWindow:async(o)=>{const w=window.open('about:blank','pip','width='+o.width+',height='+o.height);return w}}}""")
  pg.evaluate("pStart88(pget88().kinds[0],'work')");pg.wait_for_timeout(500)
  with pg.context.expect_page() as pi:
      pg.evaluate("pip207()")
  pp=pi.value;pp.wait_for_timeout(900)
  pp.set_viewport_size({'width':340,'height':136})
  info=pp.evaluate("(()=>{const r=document.getElementById('r');return {ph:r.dataset.ph,m:r.querySelector('.q-m').textContent,k:r.querySelector('.q-k').textContent,go:r.querySelector('.q-go').textContent,tag:r.querySelector('.q-ph').textContent,over:document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1}})()")
  ok(info['ph']=='work' and ':' in info['m'] and '일시정지' in info['go'] and info['tag']=='집중 중',f'PiP: 집중 중 모양',info)
  ok(not info['over'],'PiP: 340×136에 안 넘침')
  pp.screenshot(path=SP+'pip-work.png')
  pp.click('.q-go');pp.wait_for_timeout(500)
  ok(pg.evaluate("PM88.run===false"),'PiP: 일시정지 반영')
  pp.click('[data-fl207=exp]');pp.wait_for_timeout(500)
  ok(pp.evaluate("document.getElementById('r').classList.contains('xp')&&document.querySelector('.s-t').textContent.length>0"),'PiP: ▾ 펼침')
  pp.screenshot(path=SP+'pip-open.png')
  pp.click('[data-fl207=menu]');pp.wait_for_timeout(300)
  ok(pp.evaluate("!document.querySelector('.fl88mn').hidden&&document.querySelectorAll('.fl88mn button').length>=3"),'PiP: ⋯ 메뉴')
  pp.screenshot(path=SP+'pip-menu.png')
  # 쉬는 시간 모양
  pg.evaluate("PM88.phase='break';PM88.dur=300000;PM88.acc=0;PM88.run=true;PM88.t0=Date.now();PM88.hold=null;pSave88();pFl88()");pp.wait_for_timeout(400)
  pg.evaluate("pFl88()");pp.wait_for_timeout(300)
  ok(pp.evaluate("document.getElementById('r').dataset.ph")=='brk' and pp.evaluate("document.querySelector('.q-ph').textContent").startswith('☕'),'PiP: 쉬는 중 모양(파랑+글자)')
  pg.evaluate("PM88.hold='breakdone';PM88.run=false;pSave88();pFl88()");pp.wait_for_timeout(300)
  ok(pp.evaluate("document.getElementById('r').dataset.ph")=='hold' and '다음' in pp.evaluate("document.querySelector('.q-go').textContent"),'PiP: 끝남 모양')
  b.close()
print('FAILS',len(FAILS),FAILS,[e for e in errs if 'favicon' not in e][:3])
