# ---------- v13.215 (patch.py 안에서 exec): 홈 식사·몸무게 칸 `🗓 내일 식단` 접힘 줄 — w262·v262.css 새 ----------
rep('<b>β 베타 v13.214</b>','<b>β 베타 v13.215</b>')
rep('</style>\n\n<header','\n'+rd('v262.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w262.js')+s[i:]
