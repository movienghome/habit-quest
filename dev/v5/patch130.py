# ---------- v13.53 (patch.py 안에서 exec): w162 — 돌아보기 손보기(컨디션 달력 칸 누르기 · 그래프 말풍선 · 전투 기록 날짜 카드) + v162.css ----------
rep('</style>\n\n<header','\n'+rd('v162.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w162.js')+s[i:]
