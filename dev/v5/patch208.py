# ---------- v13.127 (patch.py 안에서 exec): 홈 오늘 칸 ☑ 여러 개 고르기 (w222·v222.css 끼우기) ----------
rep('<b>β 베타 v13.126</b>','<b>β 베타 v13.127</b>')
rep('</style>\n\n<header','\n'+rd('v222.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w222.js')+s[i:]
