# ---------- v13.59 (patch.py 안에서 exec): w173 관리↔위생 기본 목록·끝낸 관리 묶음 칩 (v173.css) ----------
rep('</style>\n\n<header','\n'+rd('v173.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w173.js')+s[i:]
rep('<b>β 베타 v13.58</b>','<b>β 베타 v13.59</b>')
