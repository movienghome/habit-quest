# ---------- v13.241 (patch.py 안에서 exec): 전반 검토 A안 — 화면 오류 7건(w276·v276.css 새, w192·v5z·w133 직접) + 틱틱 가져오기 코드 삭제(v5f·v5g·patch·patch2·v200.css) ----------
rep('<b>β 베타 v13.240</b>','<b>β 베타 v13.241</b>')
rep('</style>\n\n<header','\n'+rd('v276.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w276.js')+s[i:]
