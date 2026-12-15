# ---------- v13.183 (patch.py 안에서 exec): 작품 영역 — 홈 오늘 투자 막대 + 이번 주·누적 창 — w243·v243.css 새 ----------
rep('<b>β 베타 v13.182</b>','<b>β 베타 v13.183</b>')
rep('</style>\n\n<header','\n'+rd('v243.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w243.js')+s[i:]
