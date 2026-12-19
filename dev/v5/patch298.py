# ---------- v13.217 (patch.py 안에서 exec): 🍅 알람 이어폰 음악 위로(소리 크기·audioSession·전체화면 깜빡임) — w264·v264.css 새 ----------
rep('<b>β 베타 v13.216</b>','<b>β 베타 v13.217</b>')
rep('</style>\n\n<header','\n'+rd('v264.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w264.js')+s[i:]
