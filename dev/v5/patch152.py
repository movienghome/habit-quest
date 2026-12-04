# ---------- v13.72 (patch.py 안에서 exec): w188 식사 블록 간소화(끼니 이모지만·📝)·빈 시간 🍽 식사·아침/간식 그날만·자주 먹는 메뉴 (v188.css) + w80 직접 ----------
rep('<b>β 베타 v13.71</b>','<b>β 베타 v13.72</b>')
rep('</style>\n\n<header','\n'+rd('v188.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w188.js')+s[i:]
