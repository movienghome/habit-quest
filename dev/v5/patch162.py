# ---------- v13.81 (patch.py 안에서 exec): w199 😶 피하고 있어요 — 한 화면 추천·✂ 여러 조각 쪼개기·🔧 다시 정하기·주 N회 미루기 연결 (v199.css) ----------
rep('<b>β 베타 v13.80</b>','<b>β 베타 v13.81</b>')
rep('</style>\n\n<header','\n'+rd('v199.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w199.js')+s[i:]
