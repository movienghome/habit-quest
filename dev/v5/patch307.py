# ---------- v13.225 (patch.py 안에서 exec): 오늘 습관 ✓ 칩이 가장 오래된 기록을 지우던 것 고침 + 🗑 지운 기록 보관함 — w266·v266.css 새 ----------
rep('<b>β 베타 v13.224</b>','<b>β 베타 v13.225</b>')
rep('</style>\n\n<header','\n'+rd('v266.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w266.js')+s[i:]
