# ---------- v13.80 (patch.py 안에서 exec): w198 주 N회 안/못 함·미루기(누른 블록 날) · 오늘 루틴 한 줄 칩 · 캘린더 추가 기본 Fixed · 할 일·블록 우클릭 메뉴 정리 (+ w179 직접: 기본 목록 칩) ----------
rep('<b>β 베타 v13.79</b>','<b>β 베타 v13.80</b>')
rep('</style>\n\n<header','\n'+rd('v198.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w198.js')+s[i:]
