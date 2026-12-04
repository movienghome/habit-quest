# ---------- v13.72 (patch.py 안에서 exec): w190 몸 기록 강화 1단계 — 끼니 칩 · 잠 줄 · 몸무게 줄 (v190.css) ----------
rep('<b>β 베타 v13.71</b>','<b>β 베타 v13.72</b>')
rep('</style>\n\n<header','\n'+rd('v190.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w190.js')+s[i:]
# 2단계: w191 🎯 이번 주 몸 목표판 (v191.css)
rep('</style>\n\n<header','\n'+rd('v191.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w191.js')+s[i:]
