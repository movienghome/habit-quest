# t374 (v13.249): 할 일 '오늘' ✓ 끝냄 칩은 펼침을 저장하지 않음 — 늘 접힌 채 시작, 눌러 펼치면 그 화면에서만, 옛 저장값(C.tc131.done) 지움
import os,json,sys
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
src=open('/home/claude/habit-quest/dev/v5/t139.py',encoding='utf-8').read().split("with sync_playwright() as pw:")[0]
exec(src)
S="""(()=>{const td=midKey68();const mk=(n,d)=>{const t=newTask({title:n,due:d==null?null:addDays(td,d)});saveTask(t);return t};
 mk('오늘A',0);const dn=mk('끝낸 일',-1);dn.status=2;dn.doneAt=td;saveTask(dn);const D=DAYS[td]=DAYS[td]||{date:td,entries:[]};D.entries=D.entries||[];
 D.entries.push({id:'e1',kind:'task',tid:dn.id,name:'끝낸 일',xp:0,gold:0,cond:0,t:Date.now()});C.tc131={done:1,care:1};window.DONE131=0;render();return 1})()"""
ST="({ex:document.querySelector('#tList [data-tc131=\"done\"]').getAttribute('aria-expanded'),tp:!!document.querySelector('#tList .tp131[data-tp131=\"done\"]'),saved:JSON.stringify(C.tc131)})"
with sync_playwright() as pw:
  for W,H,touch in SIZES:
    b,pg=run2(pw,W,H,touch);J(pg,S);J(pg,"location.hash='tasks'");pg.wait_for_timeout(800);notoast(pg)
    s=J(pg,ST);ok(s['ex']=='false' and not s['tp'],f'[{W}] 옛 저장값 done:1이어도 끝냄은 접힌 채 시작',s)
    ok('done' not in json.loads(s['saved']) and 'care' in json.loads(s['saved']),f'[{W}] 옛 done 값만 지움(다른 칩 기억은 그대로)',s)
    tap(pg,pg.locator('#tList [data-tc131="done"]').first,touch);pg.wait_for_timeout(500)
    s=J(pg,ST);ok(s['ex']=='true' and s['tp'] and 'done' not in json.loads(s['saved']),f'[{W}] 눌러 펼침 · 설정에 저장 안 함',s)
    tap(pg,pg.locator('#tList [data-tc131="done"]').first,touch);pg.wait_for_timeout(500)
    s=J(pg,ST);ok(s['ex']=='false' and not s['tp'],f'[{W}] 다시 누르면 접힘',s)
    noerr(f'[{W}]');b.close()
print('FAILS',len(FAILS),FAILS)
