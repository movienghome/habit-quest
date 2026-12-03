# ---------- v13.58 (patch.py 안에서 exec): w168 할 일 메모 라이브뷰·높이 고정 (v168.css) ----------
rep('</style>\n\n<header','\n'+rd('v168.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w168.js')+s[i:]
rep('<b>β 베타 v13.57</b>','<b>β 베타 v13.58</b>')
