# v13.118 시험 — 지난 날에 적은 기록에 적은 날짜·시각(wd·wt·ut) + 그날 칩 + 적은 날 ↩ 줄(w217)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H)
    r=pg.evaluate("""()=>{const a=C.actions.find(x=>x.type==='good'&&!(x.opts&&x.opts.length));window.__a=a.id;
      const yk=dateKey(-1);
      ui.off=1;const e1=actEntry(a,{});commit(()=>applyEntry(curDay(),e1));
      const e2=actEntry(a,{});e2.t='09:05';commit(()=>applyEntry(curDay(),e2));ui.off=0;
      const e3=actEntry(a,{});commit(()=>applyEntry(curDay(),e3));
      window.__e=[e1.id,e2.id,e3.id];
      return {yk,e1:{late:e1.late,wd:e1.wd,wt:e1.wt,ut:e1.ut,t:e1.t},e2:{wd:e2.wd,ut:e2.ut,t:e2.t},e3:{late:e3.late,wd:e3.wd,ut:e3.ut},td:dateKey()}}""")
    ok(r['e1']['late'] and r['e1']['wd']==r['td'] and r['e1']['ut']==1 and r['e1']['wt']==r['e1']['t'],nm+' 시각 안 고른 소급: 적은 날짜·시각·시각 모름',r['e1'])
    ok(r['e2']['wd']==r['td'] and not r['e2'].get('ut') and r['e2']['t']=='09:05',nm+' 시각 고른 소급: 시각 그대로',r['e2'])
    ok(not r['e3']['late'] and not r['e3'].get('wd'),nm+' 오늘 기록엔 표시 없음',r['e3'])
    h=pg.evaluate("()=>{const yk=dateKey(-1),d=DAYS[yk];return [logRow(yk,d.entries.find(x=>x.id===window.__e[0])),logRow(yk,d.entries.find(x=>x.id===window.__e[1]))]}")
    ok('wd217' in h[0] and '나중에 적음)' not in h[0] and '>—<' in h[0],nm+' 어제 줄: 적음 칩 + 시각 —',h[0][:160])
    ok('wd217' in h[1] and '09:05' in h[1],nm+' 시각 고른 줄: 09:05 그대로',h[1][:120])
    pg.evaluate("location.hash='home'");pg.wait_for_timeout(700);pg.evaluate("render()");pg.wait_for_timeout(500)
    n=pg.evaluate("()=>document.querySelectorAll('#homeLog .lt217').length")
    ok(n==2,nm+' 홈 오늘 한 일에 ↩ 줄 2개(렌더 두 번 해도 안 겹침)',n)
    cnt=pg.evaluate("()=>[curDay().entries.length,overallOf(curDay())]")
    ok(cnt[0]==1,nm+' 오늘 기록 수엔 안 들어감',cnt)
    pg.click('#homeLog .lt217');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>!!(sheetCtx&&sheetCtx.edit&&sheetCtx.edit.date===dateKey(-1))"),nm+' ↩ 줄 누르면 어제 기록 고치기 창')
    pg.screenshot(path=f'/tmp/t252-{nm}.png')
    pg.evaluate("closeSheet()")
    # 고치기: 점수 그대로·적은 날짜 유지
    r=pg.evaluate("""()=>{const yk=dateKey(-1);const d=DAYS[yk],old=d.entries.find(x=>x.id===window.__e[0]);const a=C.actions.find(x=>x.id===window.__a);
      const neu=actEntry(a,{date:yk,exceptId:old.id});['late'].forEach(k=>{if(old[k]!=null)neu[k]=old[k]});neu.id=old.id;neu.t=old.t;
      replaceEntry(yk,old,neu);const n=d.entries.find(x=>x.id===window.__e[0]);return {wd:n.wd,wt:n.wt,ut:n.ut,late:n.late}}""")
    ok(r['wd'] and r['ut']==1 and r['late'],nm+' 기록 고쳐도 적은 때 유지',r)
    # 오늘 기록을 어제로 옮기기
    r=pg.evaluate("""()=>{const td=dateKey(),yk=dateKey(-1);moveEntry69(td,window.__e[2],yk);const n=DAYS[yk].entries.find(x=>x.id===window.__e[2]);return n?{wd:n.wd,ut:n.ut,late:n.late,t:n.t}:null}""")
    pg.wait_for_timeout(300)
    ok(r and r['late'] and r['wd'] and r['ut']==1,nm+' 오늘 기록 → 어제로 옮기면 적은 때 남김',r)
    pg.evaluate("location.hash='home'");pg.wait_for_timeout(500);pg.evaluate("render()");pg.wait_for_timeout(300)
    n=pg.evaluate("()=>document.querySelectorAll('#homeLog .lt217').length")
    ok(n==3,nm+' ↩ 줄 3개',n)
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:3])
print('FAILS',len(FAILS),FAILS)
