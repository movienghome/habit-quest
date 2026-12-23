# ---------- v13.236 (patch.py 안에서 exec): 루틴 입구 통일 R4 — 건너뛰기 단추 한 곳·이름 통일(w105·w108 직접) · 목록 줄 프리셋 칩 팝오버 — w273·v273.css 새 ----------
rep('<b>β 베타 v13.235</b>','<b>β 베타 v13.236</b>')
rep('</style>\n\n<header','\n'+rd('v273.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w273.js')+s[i:]
