# v13.258 시험 — 할 일 상세 날짜 달력: 요일 머리와 날짜 칸이 맞는지(일요일 시작·월요일 시작, 2027년 포함)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
CHK="""(()=>{const hs=[...document.querySelectorAll('#sheetC .cal221 .rc132w')].map(x=>x.textContent);
 const cs=[...document.querySelectorAll('#sheetC .cal221 .c221d')];let bad=0;
 cs.forEach((c,i)=>{const [y,m,d]=c.getAttribute('aria-label').split('-').map(Number);
  if(hs[i%7]!==['일','월','화','수','목','금','토'][new Date(y,m-1,d).getDay()])bad++});
 return [document.querySelector('#sheetC .ch221 b').innerText,bad,cs.length,hs[0]]})()"""
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        for cw in (0,1):
            b,pg=run(pw,W,H)
            try:
                J(pg,f"C.wk71=1;C.calw71={cw}")
                tid=J(pg,"(()=>{const t=newTask({title:'달력 시험'});t.due='2027-01-07';saveTask(t);return t.id})()")
                J(pg,f"openTaskSheet('{tid}')");pg.wait_for_timeout(300)
                if not J(pg,"!!document.querySelector('#sheetC .p221')"):
                    J(pg,"(()=>{const b=[...document.querySelectorAll('#sheetC button')].find(x=>/날짜·시간·반복|📅/.test(x.textContent));if(b)b.click()})()");pg.wait_for_timeout(250)
                pg.locator('#sheetC button',has_text='📅').first.click();pg.wait_for_timeout(200)
                pg.locator('#sheetC [data-c221=date]').click();pg.wait_for_timeout(200)
                for i in range(14):
                    r=J(pg,CHK)
                    ok(r[1]==0 and r[2]>=35,f'[{tag} calw71={cw}] {r[0]} 요일 머리·날짜 일치',r)
                    J(pg,"document.querySelector('#sheetC [data-c221=\"m:1\"]').click()");pg.wait_for_timeout(80)
            except Exception as e:ok(False,'예외',repr(e)[:400])
            b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS[:6])
