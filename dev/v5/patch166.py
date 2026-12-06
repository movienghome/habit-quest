# ---------- v13.85 (patch.py 안에서 exec): w203 범례 공통 부품 — 요소마다 칩, 견본+글자 한 덩어리 ----------
rep('<b>β 베타 v13.84</b>','<b>β 베타 v13.85</b>')
rep('</style>\n\n<header','\n'+rd('v203.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w203.js')+s[i:]
