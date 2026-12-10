# ---------- v13.125 (patch.py 안에서 exec): 📅 할 일 상세 날짜·시간·반복 = 한 문장(C안) (w221·v221.css 끼우기) ----------
rep('<b>β 베타 v13.124</b>','<b>β 베타 v13.125</b>')
rep('</style>\n\n<header','\n'+rd('v221.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w221.js')+s[i:]
