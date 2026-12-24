# ---------- v13.243 (12/25): 홈 공간 줄이기 B1·B2·B3·B6·C1(w277·v277.css 새) ----------
rep('<b>β 베타 v13.242</b>','<b>β 베타 v13.243</b>')
rep('</style>\n\n<header','\n'+rd('v277.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w277.js')+s[i:]
