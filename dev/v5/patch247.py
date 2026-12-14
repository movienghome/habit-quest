# ---------- v13.166 (patch.py 안에서 exec): 관리 줄 `📊 마지막 n일 전` · 날짜·시각 시트 인라인 달력 — w237·v237.css 새 ----------
rep('<b>β 베타 v13.165</b>','<b>β 베타 v13.166</b>')
rep('</style>\n\n<header','\n'+rd('v237.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w237.js')+s[i:]
