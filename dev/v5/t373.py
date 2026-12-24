# v13.246 음력 날짜 계산·기념일 시험 — 변환 전 구간 대조(한국 달력 자료 라이브러리), 기념일 입력·반복·윤달, 폰·PC
exec(open('h61.py').read())
import datetime
FAILS=[]
def ok(c,m,x=''):
    print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x!='' else ''))
    if not c:FAILS.append(m)
J=lambda pg,s:pg.evaluate(s)
with sync_playwright() as pw:
    # 1) 변환표 전 구간 대조(+ 양력→음력→양력 되돌리기)
    b,pg=run(pw,1400,900)
    r=J(pg,"""()=>{const L=lun280,out=[];let d=new Date(Date.UTC(1900,0,31));const end=Date.UTC(2049,11,31);let bad=0,n=0,rt=0;
      const rows=[];while(d.getTime()<=end){const k=d.toISOString().slice(0,10);const l=L.s2l(k);n++;
        if(!l){bad++}else{rows.push(k+' '+l.y+' '+l.m+' '+l.d+' '+(l.leap?1:0));if(L.l2s(l.y,l.m,l.d,l.leap)!==k)rt++}
        d=new Date(d.getTime()+86400000)}return {n,bad,rt,rows,range:L.range}}""")
    from korean_lunar_calendar import KoreanLunarCalendar as K
    c=K();mis=0
    for row in r['rows']:
        k,y,m,d,lp=row.split();Y,M,D=map(int,k.split('-'));c.setSolarDate(Y,M,D)
        if (c.lunarYear,c.lunarMonth,c.lunarDay,1 if c.isIntercalation else 0)!=(int(y),int(m),int(d),int(lp)):
            mis+=1
            if mis<4:print('  mismatch',row,(c.lunarYear,c.lunarMonth,c.lunarDay,c.isIntercalation))
    ok(r['bad']==0 and mis==0,f"양력→음력 {r['n']}일 전부 한국 달력 자료와 같음",{'빠짐':r['bad'],'다름':mis,'범위':r['range']})
    ok(r['rt']==0,'음력→양력으로 되돌리면 같은 날(전 구간)',r['rt'])
    # 알려진 날짜
    ok(J(pg,"lun280.l2s(2027,1,1,0)")=='2027-02-07','2027 설날 = 2/7')
    ok(J(pg,"lun280.l2s(2023,2,1,1)")=='2023-03-22','윤2월 1일(2023) = 3/22')
    ok(J(pg,"lun280.l2s(2025,6,1,1)")=='2025-07-25','윤6월 1일(2025) = 7/25')
    ok(J(pg,"lun280.l2s(2026,8,15,0)")=='2026-09-25','2026 추석 = 9/25')
    ok(J(pg,"lun280.l2s(2024,2,30,1)") is None and J(pg,"lun280.l2s(2024,6,1,1)") is None,'없는 윤달·없는 날은 null')
    b.close()
    for W,H,tag in((1400,900,'PC'),(390,844,'폰')):
        b,pg=run(pw,W,H)
        td=J(pg,"midKey68()")
        # 2) 음력 매년 반복(윤달 규칙 포함) — 함수 수준
        J(pg,"""()=>{window.T1={ann:1,status:0,ar280:{mode:'lunar',m:3,d:15,leap:0,lp:0,by:1962,once:0},due:'2026-01-01'};
          window.T2={ann:1,status:0,ar280:{mode:'lunar',m:2,d:10,leap:1,lp:0,by:0,once:0},due:'2026-01-01'};
          window.T3={ann:1,status:0,ar280:{mode:'lunar',m:2,d:10,leap:1,lp:1,by:0,once:0},due:'2026-01-01'};
          window.T4={ann:1,status:0,ar280:{mode:'lunar',m:12,d:30,leap:0,lp:0,by:0,once:0},due:'2026-01-01'}}""")
        nx=lambda v,f:J(pg,f"lun280.next({v},'{f}')")
        a=[nx('T1','2026-01-01'),nx('T1',J(pg,"lun280.l2s(2026,3,16,0)")),nx('T1',J(pg,"lun280.l2s(2027,3,16,0)"))]
        l=lambda y:J(pg,f"lun280.l2s({y},3,15,0)")
        ok(a[0]==l(2026) and a[1]==l(2027) and a[2]==l(2028),f'[{tag}] 음력 3/15 매년: 해마다 그 해 음력 3월 15일',a)
        ok(nx('T2','2026-01-01')==J(pg,"lun280.l2s(2026,2,10,0)"),f'[{tag}] 윤달 생일 기본 = 해마다 평달(2/10)')
        ok(nx('T3','2023-01-01')==J(pg,"lun280.l2s(2023,2,10,1)"),f'[{tag}] 윤달 있는 해(2023 윤2월)엔 윤달(옵션)')
        ok(nx('T3','2024-01-01')==J(pg,"lun280.l2s(2024,2,10,0)"),f'[{tag}] 윤달 없는 해엔 평달')
        l30=J(pg,"(()=>{let o=[];for(let y=2020;y<2040;y++){const s=lun280.next(T4,y+'-01-01');const l=lun280.s2l(s);o.push([y,l.m,l.d])}return o})()")
        ok(all(m==12 and d in(29,30) for y,m,d in l30),f'[{tag}] 섣달 30일 생일: 30일 없는 해는 29일',[x for x in l30 if x[2]==29][:2])
        # 3) 화면: 할 일 만들기 → 기념일 칩 → 음력으로 → 윤달·매년
        tid=J(pg,"(()=>{const t=newTask({title:'엄마 생신'});t.due=midKey68();saveTask(t);return t.id})()")
        J(pg,f"openTaskSheet('{tid}')");pg.wait_for_timeout(350)
        pg.screenshot(path=f'/tmp/t373-0-{tag}.png')
        J(pg,"(()=>{const b=document.querySelector('#sheetC .more79');if(b&&b.textContent.includes('더'))b.click()})()");pg.wait_for_timeout(150)
        ok(J(pg,"!!document.querySelector('#sheetC [data-a280=tog]')"),f'[{tag}] 상세에 🎂 기념일 칩')
        pg.click('#sheetC [data-a280=tog]');pg.wait_for_timeout(400)
        ok(J(pg,f"TASKS['{tid}'].ann===1"),f'[{tag}] 칩 누르면 기념일로')
        ok(J(pg,"!!document.querySelector('#sheetC .a280')"),f'[{tag}] 기념일 패널이 열림(칩 눌러서)')
        pg.screenshot(path=f'/tmp/t373-1-{tag}.png')
        ok(not J(pg,f"openTasks().some(t=>t.id==='{tid}')"),f'[{tag}] 할 일 목록·개수에서는 빠짐')
        pg.click('#sheetC [data-a280k="mode:lunar"]');pg.wait_for_timeout(300)
        ok(J(pg,f"TASKS['{tid}'].ar280.mode")=='lunar','[%s] 음력으로 바꿈'%tag)
        pg.select_option('#sheetC [data-a280i=m]','3');pg.wait_for_timeout(250)
        pg.select_option('#sheetC [data-a280i=d]','15');pg.wait_for_timeout(250)
        pg.fill('#sheetC [data-a280i=by]','1962');pg.keyboard.press('Tab');pg.wait_for_timeout(300)
        t=J(pg,f"TASKS['{tid}']")
        want=J(pg,"lun280.next(TASKS['%s'],midKey68())"%tid)
        ok(t['ar280']['m']==3 and t['ar280']['d']==15 and t['ar280']['by']==1962 and t['due']==want,f'[{tag}] 음력 3/15·1962 저장, 다음 차례 양력으로 환산',(t['due'],want))
        txt=J(pg,"document.querySelector('#sheetC .a2res').innerText")
        ok('음력 3월 15일' in txt and '다음 양력' in txt and '만 ' in txt,f'[{tag}] 환산 줄: 음력→양력·나이',txt.replace('\n',' / '))
        pg.screenshot(path=f'/tmp/t373-2-{tag}.png')
        pg.check('#sheetC [data-a280i=leap]');pg.wait_for_timeout(300)
        ok(J(pg,f"TASKS['{tid}'].ar280.leap")==1 and J(pg,"!!document.querySelector('#sheetC [data-a280k=\"lp:1\"]')"),f'[{tag}] 윤달 체크 → 해마다 평달/윤달 선택이 나옴')
        pg.click('#sheetC [data-a280k="lp:1"]');pg.wait_for_timeout(200)
        pg.uncheck('#sheetC [data-a280i=leap]');pg.wait_for_timeout(200)
        pg.click('#sheetC [data-a280k="mode:solar"]');pg.wait_for_timeout(300)
        ok(J(pg,f"TASKS['{tid}'].ar280.mode")=='solar' and J(pg,f"TASKS['{tid}'].ar280.leap")==0,f'[{tag}] 양력으로 되돌려도 값 유지')
        pg.click('#sheetC [data-a280k="mode:lunar"]');pg.wait_for_timeout(200)
        pg.click('#sheetC [data-a280k="once:1"]');pg.wait_for_timeout(200)
        ok(J(pg,f"TASKS['{tid}'].ar280.once")==1,f'[{tag}] 한 번만')
        pg.click('#sheetC [data-a280k="once:0"]');pg.wait_for_timeout(200)
        # 4) 캘린더: 다음 차례 달·다음 해에도 🎂 칩
        J(pg,f"(()=>{{const t=TASKS['{tid}'];t.ar280={{mode:'lunar',m:3,d:15,leap:0,lp:0,by:1962,once:0}};t.ann=1;t.due=lun280.next(t,midKey68());saveTask(t)}})()")
        due=J(pg,f"TASKS['{tid}'].due")
        pg.keyboard.press('Escape');J(pg,"closeSheet&&closeSheet()");pg.wait_for_timeout(200)
        J(pg,f"(()=>{{ui.calAnchor='{due}';ui.calSel='{due}';C.ui.cal.mode='month';location.hash='cal';render()}})()");pg.wait_for_timeout(900)
        n=J(pg,f"document.querySelectorAll('[data-calday=\"{due}\"] .cchip.ann280[data-ann280]').length")
        ok(n==1,f'[{tag}] 캘린더 월 칸에 🎂 칩 1개',n)
        ok(J(pg,f"openTasks().filter(t=>t.id==='{tid}').length")==0,f'[{tag}] 캘린더가 그려져도 목록엔 안 샘')
        pg.screenshot(path=f'/tmp/t373-3-{tag}.png')
        # 다른 해(내후년) 달 — 규칙으로 표시
        far=J(pg,f"lun280.l2s(+('{due}'.slice(0,4))+2,3,15,0)")
        J(pg,f"(()=>{{ui.calAnchor='{far}';ui.calSel='{far}';render()}})()");pg.wait_for_timeout(700)
        n2=J(pg,f"document.querySelectorAll('[data-calday=\"{far}\"] .cchip.ann280[data-ann280]').length")
        ok(n2==1,f'[{tag}] 2년 뒤 같은 음력 날짜 칸에도 🎂',(far,n2))
        # 칩 눌러 상세 열기
        pg.click(f'[data-calday="{far}"] [data-ann280]');pg.wait_for_timeout(500)
        ok(J(pg,"!!document.querySelector('#sheetC .a280')"),f'[{tag}] 캘린더 🎂 칩 누르면 기념일 상세')
        J(pg,"closeSheet&&closeSheet()")
        # 5) 홈 한 줄(7일 안)
        J(pg,f"(()=>{{const t=TASKS['{tid}'];t.ar280={{mode:'solar',m:+midKey68().slice(5,7),d:+midKey68().slice(8)+0,leap:0,lp:0,by:1990,once:0}};t.due=midKey68();saveTask(t);location.hash='home';render()}})()");pg.wait_for_timeout(900)
        al=J(pg,"document.getElementById('alerts').innerText")
        ok('엄마 생신' in al and '오늘' in al,f'[{tag}] 홈 경보판에 오늘 기념일 한 줄',al.replace('\n',' / ')[:90])
        pg.screenshot(path=f'/tmp/t373-4-{tag}.png')
        J(pg,f"(()=>{{const t=TASKS['{tid}'];const k=addDays(midKey68(),3);t.ar280={{mode:'solar',m:+k.slice(5,7),d:+k.slice(8),leap:0,lp:0,by:0,once:0}};t.due=k;saveTask(t);render()}})()");pg.wait_for_timeout(700)
        al=J(pg,"document.getElementById('alerts').innerText")
        ok('3일 뒤 엄마 생신' in al,f'[{tag}] 홈: 3일 앞이면 `3일 뒤`',al.replace('\n',' / ')[:80])
        J(pg,f"(()=>{{const t=TASKS['{tid}'];const k=addDays(midKey68(),9);t.ar280={{mode:'solar',m:+k.slice(5,7),d:+k.slice(8),leap:0,lp:0,by:0,once:0}};t.due=k;saveTask(t);render()}})()");pg.wait_for_timeout(500)
        ok('엄마 생신' not in J(pg,"document.getElementById('alerts').innerText"),f'[{tag}] 홈: 7일보다 멀면 안 뜸')
        J(pg,f"(()=>{{const t=TASKS['{tid}'];t.ar280={{mode:'solar',m:+midKey68().slice(5,7),d:+midKey68().slice(8),leap:0,lp:0,by:1990,once:0}};t.due=midKey68();saveTask(t);render()}})()")
        # 6) 날이 지나면 다음으로 굴러감(roll)
        J(pg,f"(()=>{{const t=TASKS['{tid}'];t.due='2020-01-01';ROLLEDX=1}})()")
        J(pg,"lun280.roll(1)");
        ok(J(pg,f"TASKS['{tid}'].due")>=td,f'[{tag}] 지난 기념일은 다음 차례로',J(pg,f"TASKS['{tid}'].due"))
        # 7) 저장 뒤 새로 읽어도 유지
        s=J(pg,f"JSON.stringify([TASKS['{tid}'].ann,TASKS['{tid}'].ar280.mode,TASKS['{tid}'].rep])")
        ok(s=='[1,"solar",null]',f'[{tag}] 기념일 필드 저장 모양',s)
        ok(J(pg,"document.documentElement.scrollWidth<=innerWidth+1"),f'[{tag}] 가로 넘침 없음')
        e=[x for x in errs if 'PAGEERR' in x]
        ok(not e,f'[{tag}] 오류 없음',e[:2]);errs.clear();b.close()
print('FAILS',len(FAILS),FAILS)
