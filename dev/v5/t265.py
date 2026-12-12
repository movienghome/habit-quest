# v13.131 시험 — 나쁜 식사 칩(🍔) 술 카드 자동 반영·중복 방지 + 몸무게 7일 평균 기준 설명
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    r=pg.evaluate("""()=>{const k=dateKey(),d=dayOf(k);d.ml190=[];d.entries=[];const ws=wkStart190(k);
      const bad=()=>bgState190(ws,k).bad;const out={};out.base=bad();
      d.entries.push({id:'e1',type:'bad',aid:'b1',name:'술',xp:0,gold:0,cond:0});out.alc=bad();
      d.ml190=[{id:'m1',m:'d',g:['alc'],t:'20:00'}];out.alcTag=bad();
      d.ml190=[{id:'m1',m:'d',g:['bad'],t:'20:00'}];out.badTag=bad();
      d.entries=[];out.badOnly=bad();
      d.ml190=[{id:'m1',m:'d',g:['bad']},{id:'m2',m:'l',g:['over']}];out.two=bad();
      d.ml190=[];d.entries=[{id:'e2',type:'good',aid:'x',name:'술 참기'}];out.good=bad();
      return out}""")
    ok(r['alc']==r['base']+1,nm+' 술 카드만 → 나쁜 식사 +1',r)
    ok(r['alcTag']==r['base']+1,nm+' 술 카드+술 태그 끼니 → 중복 없이 +1')
    ok(r['badTag']==r['base']+1,nm+' 술 카드+나쁨 태그 끼니 → 중복 없이 +1')
    ok(r['badOnly']==r['base']+1,nm+' 나쁨 태그 끼니만 → +1')
    ok(r['two']==r['base']+2,nm+' 나쁜 끼니 둘 → +2')
    ok(r['good']==r['base'],nm+' 좋은 행동 술 참기는 안 셈')
    t=pg.evaluate("""()=>{const k=dateKey(),d=dayOf(k);d.weight=87.0;const y=dayOf(addDays(k,-1));y.weight=87.2;return html190(d,true)}""")
    ok('어제 평균' in t and '대비' in t,nm+' 7일 평균 줄에 비교 기준',t[t.find('7일 평균')-20:t.find('7일 평균')+300] if '7일 평균' in t else t[:100])
    b.close()
print('FAILS',len(FAILS),FAILS)
