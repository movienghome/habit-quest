# v13.83 시험 — 기록하기 탭 반복 줄 정리: 영역 제목 옆 ＋ · 입력 줄은 영역 맨 위 · 용기 카드 줄 없음
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def go(pw,W,H):
    b,pg=run(pw,W=W,H=H)
    J(pg,"location.hash='log'");pg.wait_for_timeout(1300)
    return b,pg
with sync_playwright() as pw:
  for W,H in ((390,844),(1400,900)):
    b,pg=go(pw,W,H)
    n=J(pg,"document.querySelectorAll('#actGroups > .ghead[data-gcollapse^=\"a:\"] .gp201').length")
    ok(n>=5,f'[{W}] 영역 제목마다 ＋ 칩이 있음',n)
    ok(J(pg,"[...document.querySelectorAll('#actGroups .add141f')].every(f=>f.offsetParent===null)"),f'[{W}] 닫힌 입력 줄은 안 보임(＋ 추가 칩 줄 없음)')
    ok(J(pg,"!document.querySelector('#actGroups details.bv180')&&![...document.querySelectorAll('#actGroups')].some(g=>/용기 카드 \\d+개/.test(g.innerText))"),f'[{W}] ⚔ 용기 카드 n개 줄 없음')
    ok(J(pg,"[...document.querySelectorAll('#actGroups .acts:not(.now96) > .act[data-info]')].filter(r=>{const a=C.actions.find(x=>x.id===r.dataset.info.slice(4));return a&&a.brave&&r.offsetParent}).length===0"),f'[{W}] 영역 묶음에서 용기 카드 숨김')
    # ＋ → 맨 위에 입력 줄, 묶음 접힘 안 됨
    pg.click('#actGroups .ghead[data-gcollapse="a:body"] .gp201');pg.wait_for_timeout(400)
    r=J(pg,"(()=>{const f=document.querySelector('form.add141f[data-area=body]'),h=document.querySelector('.ghead[data-gcollapse=\"a:body\"]'),a=f.parentElement.querySelector('.act');return {vis:!!f.offsetParent,top:f.getBoundingClientRect().top-h.getBoundingClientRect().bottom,first:a.getBoundingClientRect().top-f.getBoundingClientRect().bottom,shut:h.classList.contains('shut'),focus:document.activeElement===f.querySelector('input')}})()")
    ok(r['vis'] and 0<=r['top']<40 and r['first']>=-1 and not r['shut'] and r['focus'],f'[{W}] ＋ → 제목 바로 밑에 입력 줄 열림·입력칸 포커스·묶음은 안 접힘',r)
    pg.keyboard.type('시험 스쿼트');pg.keyboard.press('Enter');pg.wait_for_timeout(700)
    ok(J(pg,"C.actions.some(a=>a.name==='시험 스쿼트'&&a.area==='body')"),f'[{W}] 입력하고 Enter → 그 영역에 카드 추가')
    ok(J(pg,"document.querySelector('.ghead[data-gcollapse=\"a:mind\"] .gp201')!==null"),f'[{W}] 다시 그린 뒤에도 ＋ 있음')
    # Esc로 닫기
    pg.click('#actGroups .ghead[data-gcollapse="a:mind"] .gp201');pg.wait_for_timeout(300)
    pg.keyboard.press('Escape');pg.wait_for_timeout(400)
    ok(J(pg,"!document.querySelector('form.add141f[data-area=mind]').classList.contains('open142')&&!document.querySelector('.ghead[data-gcollapse=\"a:mind\"] .gp201').classList.contains('on')"),f'[{W}] Esc로 닫으면 ＋ 표시도 꺼짐')
    # ＋ 한 번 더 누르면 닫힘(빈 칸일 때)
    pg.click('#actGroups .ghead[data-gcollapse="a:mind"] .gp201');pg.wait_for_timeout(250);pg.click('#actGroups .ghead[data-gcollapse="a:mind"] .gp201');pg.wait_for_timeout(250)
    ok(J(pg,"!document.querySelector('form.add141f[data-area=mind]').classList.contains('open142')"),f'[{W}] ＋ 다시 누르면 닫힘')
    # 용기 거르기: 영역 묶음에서도 용기 카드가 보임
    J(pg,"[...document.querySelectorAll('button,.chipbtn,[data-lt]')].find(e=>/용기\\s*\\d/.test(e.textContent)&&e.closest('.panel'))?.click()");pg.wait_for_timeout(700)
    nb=J(pg,"[...document.querySelectorAll('#actGroups .acts:not(.now96) .act')].filter(e=>e.offsetParent).length")
    ok(nb>=1,f'[{W}] ⚔ 용기 거르기에선 용기 카드가 바로 보임',nb)
    # 찾기: 용기 카드 이름으로 찾으면 보임
    J(pg,"C.ui.list.filter='all';render()");pg.wait_for_timeout(500)
    name=J(pg,"(C.actions.find(a=>a.brave&&!a.doneAt)||{}).name")
    J(pg,"document.getElementById('aq142b')&&document.getElementById('aq142b').click()");pg.wait_for_timeout(200)
    pg.fill('#aq141i',name or '');pg.wait_for_timeout(500)
    ok(J(pg,"[...document.querySelectorAll('#actGroups .acts:not(.now96) .act')].some(e=>e.offsetParent&&e.innerText.includes(%r))"%name),f'[{W}] 용기 카드 이름으로 찾으면 영역 묶음에서도 보임',name)
    ok(J(pg,"document.documentElement.scrollWidth<=innerWidth+1"),f'[{W}] 가로 넘침 없음')
    ok(not [e for e in errs if 'PAGEERR' in e],f'[{W}] 오류 없음',errs[:3])
    b.close()
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
