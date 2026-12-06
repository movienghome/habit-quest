# ---------- v13.93 (patch.py 안에서 exec): 🍅 뽀모도로 1단계 강화 — 종류별 시간·긴 휴식·5분 전 알림·하루 목표·플로팅 타이머(w207·v207.css 끼우기, w88·w106·w137 직접) ----------
rep('<b>β 베타 v13.92</b>','<b>β 베타 v13.93</b>')
rep('</style>\n\n<header','\n'+rd('v207.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w207.js')+s[i:]
