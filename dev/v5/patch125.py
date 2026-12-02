# ---------- v13.44 (patch.py 안에서 exec): w160 — 옵션 표 끌어서 순서 · 삭제 되돌리기 · 기준형 카드 표시(v160.css) + w86·w144 직접(지난 날 주 N회 자리 남김) + w149 직접 ----------
rep('<b>β 베타 v13.43</b>','<b>β 베타 v13.44</b>')
rep('</style>\n\n<header','\n'+rd('v160.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w160.js')+s[i:]
