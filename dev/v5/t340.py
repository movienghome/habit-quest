# v13.213 시험 — 할 일 목록 우클릭 숨기기·비면 숨기기 / 홈 오늘 한 일 우클릭 메뉴
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def side(pg):return J(pg,"[...document.querySelectorAll('#tSide [data-tsel]')].map(b=>b.dataset.tsel+(b.classList.contains('hid260')?'~':''))")
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC')]:
        b,pg=run(pw,W,H)
        try:
            J(pg,"()=>{C.lists.push({id:'zz1',name:'빈목록'});C.lists.push({id:'zz2',name:'찬목록'});const t=newTask({title:'가나'});t.list='zz2';saveTask(t);save('config')}")
            J(pg,"location.hash='tasks';render()");pg.wait_for_timeout(500)
            s=side(pg);ok('l:zz1' in s and 'l:zz2' in s and 'tomorrow' in s,'처음엔 다 보임',s)
            # 스마트 우클릭 → 숨기기
            pg.click('#tSide [data-tsel="tomorrow"]',button='right');pg.wait_for_timeout(200)
            txt=J(pg,"document.querySelector('#m61').innerText")
            ok('숨기기' in txt and '비면' in txt,'스마트 우클릭 메뉴',txt)
            pg.click('#m61 button:has-text("숨기기")');pg.wait_for_timeout(300)
            s=side(pg);ok('tomorrow' not in s,'내일 숨음',s)
            ok(J(pg,"!!document.querySelector('[data-hidtog260]')"),'숨긴 목록 단추')
            pg.click('[data-hidtog260]');pg.wait_for_timeout(300)
            s=side(pg);ok('tomorrow~' in s,'숨긴 목록 보기에서 흐리게',s)
            pg.click('#tSide [data-tsel="tomorrow"]',button='right');pg.wait_for_timeout(200)
            pg.click('#m61 button:has-text("다시 보이기")');pg.wait_for_timeout(300)
            s=side(pg);ok('tomorrow' in s,'다시 보임',s)
            # 사용자 목록 비면 숨기기
            pg.click('#tSide [data-tsel="l:zz1"]',button='right');pg.wait_for_timeout(200)
            pg.click('#m61 button:has-text("비면")');pg.wait_for_timeout(300)
            s=side(pg);ok('l:zz1' not in s or 'l:zz1~' in s,'빈 목록 숨음',s)
            s=side(pg);ok('l:zz2' in s,'찬 목록은 남음',s)
            # 목록 숨기기
            pg.click('#tSide [data-tsel="l:zz2"]',button='right');pg.wait_for_timeout(200)
            pg.click('#m61 button:has-text("목록에서 숨기기")');pg.wait_for_timeout(300)
            s=side(pg);ok('l:zz2~' in s,'찬 목록 숨김(숨긴 목록 보기 켜짐 → 흐림)',s)
            # 저장 확인
            pg.click('[data-hidtog260]');pg.wait_for_timeout(300);s=side(pg);ok('l:zz2' not in s and 'l:zz1' not in s and 'l:zz2~' not in s,'가리면 사라짐',s)
            ok(J(pg,"C.ui.hideEmpty.includes('l:zz1')&&C.lists.find(l=>l.id==='zz2').hide===1"),'설정에 저장')
            # 홈 오늘 한 일
            J(pg,"location.hash='home';render()");pg.wait_for_timeout(500)
            pg.click('.hblock[data-hid="todaylog"] h2',button='right');pg.wait_for_timeout(200)
            txt=J(pg,"document.querySelector('#m61').innerText")
            ok('통계' in txt and '편집' in txt and '위로' not in txt and '접기' not in txt,'오늘 한 일 우클릭 메뉴',txt)
            pg.click('#m61 button:has-text("통계")');pg.wait_for_timeout(400)
            ok(J(pg,"location.hash")=='#stats','통계로 이동')
            J(pg,"location.hash='home';render()");pg.wait_for_timeout(400)
            J(pg,"()=>{const h=[...document.querySelectorAll('.hblock[data-hid]')].find(e=>e.dataset.hid!=='todaylog'&&e.offsetParent&&e.querySelector('[data-collapse]'));const r=h.getBoundingClientRect();h.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:r.left+20,clientY:r.top+10}))}");pg.wait_for_timeout(200)
            ok('위로' in J(pg,"document.querySelector('#m61').innerText"),'다른 칸은 그대로')
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
