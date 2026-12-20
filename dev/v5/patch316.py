# ---------- v13.234 (patch.py 안에서 exec): 러닝 거리·시간·페이스 두 칸 자동(w231 직접) · 같은 날 러닝 둘 '페이스 없음'·페이스 있는 쪽만 남기기 — w271·v271.css 새 ----------
rep('<b>β 베타 v13.233</b>','<b>β 베타 v13.234</b>')
rep('</style>\n\n<header','\n'+rd('v271.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w271.js')+s[i:]
