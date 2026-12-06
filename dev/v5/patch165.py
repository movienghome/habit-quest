# ---------- v13.84 (patch.py 안에서 exec): w202 돌아보기 통계 카드 → 한 줄 띠 ----------
rep('<b>β 베타 v13.83</b>','<b>β 베타 v13.84</b>')
rep('</style>\n\n<header','\n'+rd('v202.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w202.js')+s[i:]
