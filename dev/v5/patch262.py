# ---------- v13.181 (patch.py 안에서 exec): 뽀모도로 타임별 점수·한 타임 한 줄·구슬 한 타임 하나 — w241·v241.css 새, w240 직접 ----------
rep('<b>β 베타 v13.180</b>','<b>β 베타 v13.181</b>')
rep('</style>\n\n<header','\n'+rd('v241.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w241.js')+s[i:]
