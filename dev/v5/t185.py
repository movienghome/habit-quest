"""v13.44 — 12/2 사용자 요청: ① 주 N회 자리가 자정 지나도 시간표에 남게 ② 세부 옵션 끌어서 순서 ③ 옵션 삭제 되돌리기 ④ 기준형 카드 표시
 S1 지난 날 못 한 자리가 tasksOn(어제)에 남고, 그날 했어요/옮기기/주 횟수를 채우면 사라짐, 3주 넘게 옛것은 안 그림, 끝낸 자리는 끝낸 칩으로
 S2 옵션 표 ⋮⋮ 손잡이를 마우스로 끌어 순서 바뀜(id 그대로), 같은 자리에 놓으면 그대로
 S3 × 삭제 → 되돌리기(알림·창 안 단추) → 원래 자리·값·id
 S4 기준형 카드: 기록하기 줄 `⇄ 기준형`·이중 테두리, 편집 목록 마크 ⇄, 편집 제목 ⇄, 메타 칩 `⇄ 기준형`, 일반 카드는 그대로
"""
from h61 import *
import json as J
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    # ---------- S1 ----------
    r=J.loads(pg.evaluate("""()=>{const td=midKey68(),y=addDays(td,-1),y2=addDays(td,-2),old=addDays(weekStart(td),-30);
      const mk=(n,sl)=>{const t=newTask({title:n});t.rep={f:'x',n:5};t.list='Latelier';t.dur=60;t.sl91=sl;saveTask(t);return t};
      const a=mk('시나리오A',{[y]:'09:00',[td]:'10:00'}),c=mk('시나리오C',{[y]:'11:00'}),d=mk('시나리오D',{[old]:'09:00'}),e=mk('시나리오E',{[y]:'13:00'});
      const on=k=>tasksOn(k).map(t=>t.title).filter(x=>/^시나리오/.test(x)).sort();
      const o={y,before:on(y),oldDay:on(old)};
      didDay133(c.id,y);render();o.afterDone=on(y);o.doneChip=doneTasks84(y).list.map(x=>x.t.title).filter(x=>/^시나리오/.test(x));
      delete e.sl91[y];e.sl91[td]='14:00';saveTask(e);o.afterMove=on(y);
      return JSON.stringify(o)}"""))
    print(r)
    ok(r['before']==['시나리오A','시나리오C','시나리오E'],'S1 못 한 어제 자리 셋이 어제 시간표에 남음',r['before'])
    ok(r['oldDay']==[],'S1 3주도 더 지난 옛 자리는 안 그림',r['oldDay'])
    ok('시나리오C' not in r['afterDone'] and '시나리오C' in r['doneChip'],'S1 뒤늦게 그날 했어요 → 자리는 사라지고 끝낸 칩으로',(r['afterDone'],r['doneChip']))
    ok('시나리오E' not in r['afterMove'] and r['afterMove']==['시나리오A'],'S1 다른 날로 옮기면 어제에서 빠짐',r['afterMove'])
    # ---------- S2 ----------
    pg.evaluate("()=>{location.hash='#edit';render()}");pg.wait_for_timeout(400)
    pg.evaluate("""()=>{C.actions.push({id:'d160',name:'시험 순서',type:'bad',area:'body',cond:4,gold:0,xp:0,opts:[{id:'o1',name:'하나',tp:'good',xp:3,cond:2},{id:'o2',name:'둘'},{id:'o3',name:'셋',tp:'mid'},{id:'o4',name:'넷'}]});save('config');openActionEditor('d160')}""");pg.wait_for_timeout(500)
    if not pg.locator('#sheetC [data-cr150="0"]').first.is_visible():
        pg.click('#sheetC [data-t95="opts"]');pg.wait_for_timeout(250)
    ok(pg.locator('#sheetC .hand160').count()==4,'S2 옵션 줄마다 ⋮⋮ 손잡이',pg.locator('#sheetC .hand160').count())
    ov=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .dd160 .vrow')].every(r=>r.scrollWidth<=r.clientWidth+2)");ok(ov,'S2 손잡이를 넣어도 옵션 줄이 가로로 안 넘침')
    def drag(src,dst,low=True):
        s=pg.locator(f'#sheetC [data-rowid="{src}"] .hand160').bounding_box();d=pg.locator(f'#sheetC [data-rowid="{dst}"]').bounding_box()
        pg.mouse.move(s['x']+8,s['y']+8);pg.mouse.down();pg.mouse.move(s['x']+12,s['y']+20,steps=3)
        pg.mouse.move(d['x']+60,d['y']+(d['height']*0.8 if low else d['height']*0.2),steps=10);pg.wait_for_timeout(120);pg.mouse.up();pg.wait_for_timeout(500)
    drag('o1','o3')   # 하나를 셋 아래로 → 둘·셋·하나·넷
    ids=pg.evaluate("()=>C.actions.find(a=>a.id==='d160').opts.map(o=>o.id)");ok(ids==['o2','o3','o1','o4'],'S2 끌어서 순서 바뀜',ids)
    o1=pg.evaluate("()=>JSON.stringify(C.actions.find(a=>a.id==='d160').opts.find(o=>o.id==='o1'))");ok('"tp":"good"' in o1 and '"xp":3' in o1,'S2 옵션 값은 그대로',o1)
    nm=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .dd160 [data-f=\"name\"]')].map(i=>i.value)");ok(nm==['둘','셋','하나','넷'],'S2 편집 창 줄도 새 순서로 다시 그려짐',nm)
    drag('o4','o2',low=False)   # 넷을 둘 위로
    ids=pg.evaluate("()=>C.actions.find(a=>a.id==='d160').opts.map(o=>o.id)");ok(ids==['o4','o2','o3','o1'],'S2 맨 위로도 끌어짐',ids)
    # ---------- S3 ----------
    pg.evaluate("()=>{const a=C.actions.find(a=>a.id==='d160');window.__e=JSON.stringify({vid:'o3'});}")
    pg.click('#sheetC [data-aeodel="2"]');pg.wait_for_timeout(500)   # 셋(o3) 삭제
    ids=pg.evaluate("()=>C.actions.find(a=>a.id==='d160').opts.map(o=>o.id)");ok(ids==['o4','o2','o1'],'S3 × 로 지움',ids)
    if not pg.locator('#sheetC [data-ou160]').first.is_visible():
        pg.click('#sheetC [data-t95="opts"]');pg.wait_for_timeout(250)
    ok(pg.locator('#sheetC [data-ou160]').count()==1,'S3 창 안에 되돌리기 단추',pg.locator('#sheetC [data-ou160]').count())
    ok(pg.evaluate("()=>/되돌리기/.test((document.getElementById('toast')||{}).textContent||'')"),'S3 알림에도 되돌리기')
    pg.click('#sheetC [data-ou160]');pg.wait_for_timeout(500)
    o=pg.evaluate("()=>C.actions.find(a=>a.id==='d160').opts.map(o=>o.id+':'+(o.tp||''))");ok(o==['o4:','o2:','o3:mid','o1:good'],'S3 원래 자리·판정으로 되돌아옴',o)
    ok(pg.locator('#sheetC [data-ou160]').count()==0,'S3 되돌린 뒤 단추 사라짐')
    # ---------- S4 ----------
    pg.evaluate("()=>{closeSheet()}");pg.wait_for_timeout(300)
    pg.evaluate("()=>{location.hash='#log';render()}");pg.wait_for_timeout(600)
    ids=J.loads(pg.evaluate("()=>JSON.stringify([...document.querySelectorAll('.act[data-info]')].map(e=>e.dataset.info.slice(4)).filter(id=>{const a=C.actions.find(x=>x.id===id);return a&&!(a.opts||[]).length}).slice(0,2))"))
    mid,oid=ids[0],ids[1]
    pg.evaluate("""(id)=>{const a=C.actions.find(x=>x.id===id);a.opts=[{id:'m1',name:'좋은쪽',tp:'good',xp:2,cond:3},{id:'m2',name:'나쁜쪽',tp:'bad',cond:5}];save('config');render()}""",mid);pg.wait_for_timeout(500)
    g=lambda id:pg.evaluate("""(id)=>{const e=document.querySelector(`.act[data-info="act:${id}"]`);return e?JSON.stringify({c:e.className,x:(e.querySelector('.xp')||{}).textContent}):null}""",id)
    row=g(mid);print(row)
    row=J.loads(row);ok('mix160' in row['c'] and '기준형' not in (row['x'] or ''),'S4 기록하기 줄: 겹 □ 표시(v13.49부터 `⇄ 기준형` 글자 없음)',row)
    other=J.loads(g(oid));ok('mix160' not in other['c'] and '기준형' not in (other['x'] or ''),'S4 일반 카드는 그대로',other)
    pg.evaluate("()=>{location.hash='#edit';render()}");pg.wait_for_timeout(700)
    mk=pg.evaluate("""(id)=>{const c=document.querySelector(`.dchip [data-aedit="${id}"]`);const ch=c&&c.closest('.dchip');return ch?JSON.stringify({m:(ch.querySelector('.bn > b')||{}).textContent,c:ch.className,t:ch.textContent}):null}""",mid)
    print(mk and mk[:240])
    mk=J.loads(mk);ok(mk['m']=='⇄' and 'mix160c' in mk['c'] and '기준형' not in mk['t'],'S4 편집 보드 칩: ⇄ (v13.49부터 `기준형` 글자 없음)',mk)
    pg.evaluate("(id)=>openActionEditor(id)",mid);pg.wait_for_timeout(500)
    h=pg.evaluate("()=>(document.querySelector('#sheetC .mixchip160')||{}).textContent||''");ok('기준형' in h,'S4 편집 창 종류 칸 옆 `⇄ 기준형 카드` 글자',h)
    pg.click('#sheetC [data-t95="opts"]') if not pg.locator('#sheetC [data-tp149="0"]').first.is_visible() else None
    pg.wait_for_timeout(200)
    for _ in range(4):
        if pg.evaluate("()=>document.querySelector('#sheetC [data-tp149=\"1\"]').textContent")=='▲':break
        pg.click('#sheetC [data-tp149="1"]');pg.wait_for_timeout(150)
    h=pg.evaluate("()=>document.querySelectorAll('#sheetC .mixchip160').length");ok(h==0,'S4 판정을 바꿔 섞이지 않으면 글자가 바로 사라짐',h)
    # ---------- S5 ----------
    r=J.loads(pg.evaluate("""()=>{const td=midKey68(),y=addDays(td,-1);
      const t=newTask({title:'시나리오○'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.sl91={[y]:'14:00'};saveTask(t);
      const host=document.createElement('div');host.id='s5h';host.dataset.drop='col:'+y;host.innerHTML=`<div class="blk" data-ctask="${t.id}"><button type="button" data-tdone="${t.id}">○</button></div>`;document.body.appendChild(host);
      return JSON.stringify({id:t.id,y,td})}"""))
    pg.evaluate("()=>document.querySelector('#s5h [data-tdone]').click()");pg.wait_for_timeout(400)
    r2=J.loads(pg.evaluate("""(a)=>{const t=TASKS[a.id];const on=k=>(DAYS[k]&&DAYS[k].entries||[]).filter(e=>e.tid===a.id).length;return JSON.stringify({y:on(a.y),td:on(a.td),slot:tasksOn(a.y).some(x=>x.id===a.id),chip:doneTasks84(a.y).list.some(x=>x.t.id===a.id)})}""",r))
    ok(r2['y']==1 and r2['td']==0,'S5 지난 날 블록 ○ → 어제 기록 1건, 오늘 0건',r2)
    ok((not r2['slot']) and r2['chip'],'S5 어제 블록은 사라지고 끝낸 칩으로',r2)
    # ---------- S6 ----------
    r=J.loads(pg.evaluate("""()=>{const td=midKey68(),ws=weekStart(td),y=addDays(td,-1);
      const a={id:'sn160',name:'시나리오 카드',type:'good',area:'make',cond:2,gold:0,xp:5};C.actions.push(a);save('config');
      const t=newTask({title:'시나리오주'});t.rep={f:'x',n:5};t.min91=3;t.list='Latelier';t.dur=25;t.aid='sn160';t.sl91={[y]:'14:00',[td]:'15:00'};saveTask(t);
      const D=k=>dayOf(k);const add=(k,n)=>{for(let i=0;i<n;i++){D(k).entries.push({id:'e'+k+i,kind:'act',aid:'sn160',name:'시나리오 카드',t:'14:0'+i,n:1,xp:5})}};
      add(y,5);
      const o={y,cnt1:wkCnt91(t,ws),slotY:tasksOn(y).some(x=>x.id===t.id),slotT:tasksOn(td).some(x=>x.id===t.id),chip:doneTasks84(y).list.some(x=>x.t.id===t.id)};
      add(addDays(ws,0),1);add(addDays(ws,2),1);add(addDays(ws,3),1);add(addDays(ws,4),1);
      o.cnt2=wkCnt91(t,ws);return JSON.stringify(o)}"""))
    ok(r['cnt1']==1,'S6 하루에 5번 적어도 주 횟수는 1일',r)
    ok(r['slotY'] and r['chip']==False,'S6 카드 기록만 있어도 어제 자리 블록은 남음(끝남 표시, 칩과 겹치지 않음)',r)
    ok(r['cnt2']<=5 and r['cnt2']>=2,'S6 다른 날 카드 기록은 각각 하루로 셈',r)
    dd=pg.evaluate("""()=>{const t=Object.values(TASKS).find(x=>x.title==='시나리오주'),y=addDays(midKey68(),-1);let p=document.getElementById('calPane');if(!p){p=document.createElement('div');p.id='calPane';document.body.appendChild(p)}
      const h=document.createElement('div');h.dataset.drop='col:'+y;h.innerHTML=`<div class="blk" data-ctask="${t.id}"><span class="bt">${t.title}</span><button class="ck128" data-tdone="${t.id}">○</button></div>`;p.appendChild(h);render();
      const b=h.querySelector('.blk');return JSON.stringify({c:b.className,ck:h.querySelector('.ck128').textContent,td:h.querySelector('[data-tdone]')?1:0})}""")
    dd=J.loads(dd);ok('cd160' in dd['c'] and dd['ck']=='✓' and dd['td']==0,'S6 카드로 적은 날 블록: 끝남 모양(✓·○ 없음)',dd)
    b.close()
print('FAILS',len(F),F)
