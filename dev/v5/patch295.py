# ---------- v13.214 (patch.py 안에서 exec): 100 넘긴 날 초과분을 몸·마음 '완충'으로 모아 나쁜 날 피해를 줄임 — w261·v261.css 새 ----------
rep('<b>β 베타 v13.213</b>','<b>β 베타 v13.214</b>')
rep('</style>\n\n<header','\n'+rd('v261.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w261.js')+s[i:]
