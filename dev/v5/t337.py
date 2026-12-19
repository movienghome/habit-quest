# v13.210 시험 — 화면 배치 창이 실제 줄 구성과 같고(글자 안 깨짐·가로 스크롤 없음) 단추·끌기가 동작
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰'),(1024,768,'iPad가로')]:
        b,pg=run(pw,W,H)
        try:
            pg.evaluate("location.hash='body'");pg.wait_for_timeout(1000)
            pg.evaluate("document.querySelector('[data-l67open=\"body\"]').click()");pg.wait_for_timeout(500)
            r=pg.evaluate("""()=>{const sc=document.getElementById('sheetC');const bs=[...document.querySelectorAll('.lm61b[data-lm67] b')];
              return {hs:sc.scrollWidth-sc.clientWidth,minW:Math.min(...bs.map(x=>x.getBoundingClientRect().width)),hMax:Math.max(...bs.map(x=>x.getBoundingClientRect().height)),n:bs.length}}""")
            ok(r['hs']<=1 and r['minW']>60 and r['hMax']<45 and r['n']==8,f'[{tag}] 가로 스크롤 없음·제목 안 깨짐',r)
            order=lambda:pg.evaluate("[...document.querySelectorAll('.lm61b[data-lm67]')].map(x=>x.dataset.lm67)")
            o0=order()
            pg.evaluate("document.querySelector('[data-lm67op=\"col|몸무게 기록\"],[data-lm67op=\"up|몸무게 기록\"]').click()");pg.wait_for_timeout(300)
            o1=order()
            if W>=900:
                ok(len(pg.query_selector_all('.lm67r'))>=7,f'[{tag}] 칸 바꾸기 뒤에도 줄 구성 그려짐',len(pg.query_selector_all('.lm67r')))
            else:
                ok(o1!=o0,f'[{tag}] 아래로 단추가 순서를 바꿈',o1)
            # 끌기: 마지막 블록을 맨 위 블록 위로
            bb=pg.query_selector_all('.lm61b[data-lm67]');a=bb[-1].bounding_box();t=bb[0].bounding_box()
            k=pg.evaluate("[...document.querySelectorAll('.lm61b[data-lm67]')].pop().dataset.lm67")
            drag(pg,(a['x']+14,a['y']+a['height']/2),(t['x']+40,t['y']+4))
            o2=order()
            ok(o2[0]==k,f'[{tag}] 끌어서 맨 위로',o2[:2])
            pg.evaluate("document.querySelector('[data-lm67p=\"def\"]').click()");pg.wait_for_timeout(300)
            ok(order()==o0,f'[{tag}] 처음대로')
            if W>=900:
                pg.evaluate("document.querySelector('[data-lm67p=\"one\"]').click()");pg.wait_for_timeout(300)
                ok(len(pg.query_selector_all('.lm67r.one'))==8,f'[{tag}] 한 줄로 → 전부 넓게')
        except Exception as e:ok(False,f'[{tag}] 예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
