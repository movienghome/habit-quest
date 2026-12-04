# ---------- v13.72 (patch.py 안에서 exec): w190 몸 기록 강화 1단계 — 끼니 칩 · 잠 줄 · 몸무게 줄 (v190.css) ----------
rep('<b>β 베타 v13.72</b>','<b>β 베타 v13.73</b>')   # v13.72는 캘린더 식사 블록(w188)이 먼저 올림 → 이 작업은 v13.73
rep('</style>\n\n<header','\n'+rd('v190.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w190.js')+s[i:]
# 2단계: w191 🎯 이번 주 몸 목표판 (v191.css)
rep('</style>\n\n<header','\n'+rd('v191.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w191.js')+s[i:]
# 3단계: w192 📈 추세 통계·조언·몸무게 목표 그 자리 (v192.css)
rep('</style>\n\n<header','\n'+rd('v192.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w192.js')+s[i:]
