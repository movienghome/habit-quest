# ---------- v13.69 (patch.py 안에서 exec): w185 식사 블록 간소화·빈 시간 식사 추가·아침/간식 그날만·자주 먹는 메뉴 (v185.css) + w80 직접 ----------
rep('<b>β 베타 v13.68</b>','<b>β 베타 v13.69</b>')
rep('</style>\n\n<header','\n'+rd('v185.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w185.js')+s[i:]
