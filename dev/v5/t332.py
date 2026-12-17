# v13.205 시험 — 할 일 화면 시간표 빈 시간 추가=퍼스널, 캘린더 화면 빈 시간 추가=Fixed
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def addat(pg,view,title,tag):
    J(pg,"location.hash='%s'"%view);pg.wait_for_timeout(1500)
    if view=='cal':
        pg.click('#calModes button:has-text("1일")');pg.wait_for_timeout(800)
    n=J(pg,"document.querySelectorAll('.tgcol[data-drop^=\"col:\"]').length")
    ok(n>0,f'[{tag}] {view} 시간표 칸 있음',n)
    if not n:return None
    box=J(pg,"(()=>{const c=document.querySelector('.tgcol[data-drop^=\"col:\"]');c.scrollIntoView();const r=c.getBoundingClientRect();return [r.left+r.width/2,(()=>{for(let y=r.top+12;y<Math.min(r.bottom,innerHeight)-4;y+=6){const e=document.elementFromPoint(r.left+r.width/2,y);if(e&&e.closest('.tgcol[data-drop^=\"col:\"]')===c&&!e.closest('.blk,.cchip,button'))return y}return r.top+40})()]})()")
    pg.mouse.click(box[0],box[1]);pg.wait_for_timeout(700)
    ok(J(pg,"!!document.getElementById('cal57Add')"),f'[{tag}] {view} 빈 시간 팝업 열림')
    chip=J(pg,"(document.querySelector('[data-ch179=\"list\"]')||{}).textContent||''")
    pg.fill('#cal57Add',title);pg.wait_for_timeout(200)
    pg.keyboard.press('Enter');pg.wait_for_timeout(600)
    return chip
def listof(pg,title):
    return J(pg,"(()=>{const t=Object.values(TASKS).find(x=>x.title===%r);if(!t)return null;const l=C.lists.find(x=>x.id===t.list);return l?l.name:t.list})()"%title)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:
            if tag=='폰':J(pg,"C.tt84=true;save&&save('config')")
            c1=addat(pg,'tasks','시험할일A'+tag,tag)
            if c1 is not None:
                ok('퍼스널' in c1 or 'ersonal' in c1,f'[{tag}] 할 일 화면 칩이 퍼스널',c1)
                ok('ersonal' in str(listof(pg,'시험할일A'+tag)),f'[{tag}] 할 일 화면 저장 목록',listof(pg,'시험할일A'+tag))
            if tag=='PC':
                c2=addat(pg,'cal','시험할일B'+tag,tag)
                if c2 is not None:
                    ok('ixed' in c2,f'[{tag}] 캘린더 칩이 Fixed',c2)
                    ok('ixed' in str(listof(pg,'시험할일B'+tag)),f'[{tag}] 캘린더 저장 목록',listof(pg,'시험할일B'+tag))
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
print('ERRS',[e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
