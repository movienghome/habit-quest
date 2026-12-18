# v13.208 시험 — 화·목 기록으로 N 채운 주에 금·토 정한 자리가 시간표에 보임
# v13.208 시험 — 주 N회 N을 채운 주에도 오늘·앞날 정한 자리가 시간표에 보임, 지난 날은 옛 규칙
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
            J(pg,"""()=>{const t=newTask({title:'운동덤2'});t.rep={f:'x',n:2};t.list=fixId122();t.dur=60;
              const td=midKey68(),ws=weekStart(td);window.__td=td;t.sl91={};
              const ds=[0,1,2,3,4,5,6].map(i=>addDays(ws,i));
              window.__ds=ds;
              saveTask(t);window.__tid=t.id;
              // 지난 두 날 기록
              const past=ds.filter(k=>k<td).slice(-2);
              past.forEach(k=>{const d=DAYS[k]||(DAYS[k]={date:k,entries:[]});d.entries=d.entries||[];d.entries.push({kind:'act',type:'good',aid:'x',tid:t.id,name:'운동덤2',xp:5,gold:1,cond:1,t:'10:00'})});
              const fut=ds.filter(k=>k>=td).slice(0,2);window.__fut=fut;
              fut.forEach((k,i)=>{t.sl91[k]=i?'':'19:00'});saveTask(t);window.__past=past}""")
            J(pg,"location.hash='cal';render()");pg.wait_for_timeout(800)
            r=J(pg,"""(()=>{const id=window.__tid;return {past:window.__past,fut:window.__fut,cnt:wkCnt91(TASKS[id],weekStart(window.__td)),
              on:window.__fut.map(k=>tasksOn(k).some(t=>t.id===id)),dom:[...document.querySelectorAll('[data-tdone="'+id+'"],[data-t="'+id+'"],[data-ctask="'+id+'"]')].length,
              txt:document.body.innerText.includes('운동덤2')}})()""")
            ok(all(r['on']) and r['cnt']==2,f'[{tag}] 화·목 한 주(2/2)에 금·토 자리가 시간표에 보임',r)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
