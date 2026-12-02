"""v13.51 — 12/2 사용자 '기기 간 기록이 자꾸 안 맞음·덮어쓰기': 하루 문서 합치기(merge3)에서 두 기기가 같은 날 각자 기록하면 한쪽이 사라지던 두 곳
 S1 `food` 횟수(채소 등)는 더하기: 서버 +1(A)·내 +1(B) → +2 · 되돌림(−1)도 · 0 아래로 안 내려감 · 체크형(0/1)은 안 더함
 S2 `ft98`(식사 시각 줄)은 개수 합치기: 두 기기가 각자 더한 줄이 둘 다 남음 · 내가 지운 줄은 지워짐 · 안 건드린 쪽은 그대로
 S3 그 밖의 id 없는 객체 배열·id 배열·진행(더하기)·값 배열은 옛 동작 그대로
"""
from h61 import *
import json as J
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    def M(base,mine,srv,add=None):return J.loads(pg.evaluate("([b,l,s,a])=>JSON.stringify(merge3(b,l,s,a))",[base,mine,srv,add]))
    chk=pg.evaluate("()=>{const f=(C.food||[]).find(x=>x.kind==='check');return f?f.id:null}")
    cnt=pg.evaluate("()=>{const f=(C.food||[]).find(x=>x.kind!=='check');return f?f.id:null}") or 'veg'
    # ---------- S1 ----------
    r=M({'food':{cnt:2}},{'food':{cnt:3}},{'food':{cnt:3}});ok(r['food'][cnt]==4,'S1 두 기기가 각자 +1 → 서버 +1 + 내 +1',r)
    r=M({'food':{cnt:2}},{'food':{cnt:1}},{'food':{cnt:3}});ok(r['food'][cnt]==2,'S1 한쪽은 +1 한쪽은 −1(되돌림) → 합쳐서 그대로',r)
    r=M({'food':{cnt:1}},{'food':{cnt:0}},{'food':{cnt:0}});ok(r['food'][cnt]==0,'S1 0 아래로 안 내려감',r)
    r=M({'food':{cnt:2}},{'food':{cnt:3}},{'food':{cnt:2},'weight':61});ok(r['food'][cnt]==3 and r['weight']==61,'S1 서버가 안 바꾼 쪽은 내 값',r)
    if chk:
        r=M({'food':{chk:0}},{'food':{chk:1}},{'food':{chk:1}});ok(r['food'][chk]==1,'S1 체크형(0/1)은 안 더함(둘 다 체크 → 1)',r)
    else:print('SKIP 체크형 음식 카드가 목업에 없음')
    # ---------- S2 ----------
    t=lambda *h:[{'f':'veg','t':x} for x in h]
    r=M({'ft98':t('08:00')},{'ft98':t('08:00','13:00')},{'ft98':t('08:00','12:00')});ok(sorted(x['t'] for x in r['ft98'])==['08:00','12:00','13:00'],'S2 두 기기가 각자 더한 줄이 둘 다 남음',r)
    r=M({'ft98':t('08:00','09:00')},{'ft98':t('09:00')},{'ft98':t('08:00','09:00','12:00')});ok(sorted(x['t'] for x in r['ft98'])==['09:00','12:00'],'S2 내가 지운 줄은 지워지고 서버가 더한 줄은 남음',r)
    r=M({'ft98':t('08:00')},{'ft98':t('08:00')},{'ft98':t('08:00','12:00')});ok(len(r['ft98'])==2,'S2 내가 안 바꿨으면 서버 것 그대로',r)
    r=M({'ft98':t('08:00')},{'ft98':[{'f':'veg','t':'13:00','x':1}]+t('08:00')},{'ft98':[{'t':'12:00','f':'veg'}]+t('08:00')});ok(len(r['ft98'])==3,'S2 키 순서가 달라도 같은 줄로 셈',r)
    # ---------- S3 ----------
    r=M({'zz':[{'a':1}]},{'zz':[{'a':1},{'a':2}]},{'zz':[{'a':1},{'a':3}]});ok(r['zz']==[{'a':1},{'a':2}],'S3 다른 id 없는 객체 배열은 옛 동작(내 것)',r)
    r=M({'entries':[{'id':'e1'}]},{'entries':[{'id':'e1'},{'id':'b1'}]},{'entries':[{'id':'e1'},{'id':'a1'}]});ok(sorted(x['id'] for x in r['entries'])==['a1','b1','e1'],'S3 id 배열 합치기 그대로',r)
    r=M({'xp':10},{'xp':15},{'xp':12},True);ok(r['xp']==17,'S3 진행(더하기) 그대로',r)
    r=M({'k':['a','b']},{'k':['a','b','c']},{'k':['a','b','d']});ok(sorted(r['k'])==['a','b','c','d'],'S3 값 배열 개수 합치기 그대로',r)
    r=M({'food':{cnt:1},'o':{cnt:1}},{'food':{cnt:2},'o':{cnt:2}},{'food':{cnt:2},'o':{cnt:2}});ok(r['o'][cnt]==2 and r['food'][cnt]==3,'S3 `food`가 아닌 객체의 숫자는 안 더함',r)
    bad=[e for e in errs if 'PAGEERR' in e or ('CON' in e and 'favicon' not in e)];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
sys.exit(1 if F else 0)
