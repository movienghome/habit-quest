# ---------- v13.245 (12/25): 기록하기 카드 영역 A안 한 줄 행·머리 정리(w278·v278.css 새) ----------
rep('<b>β 베타 v13.244</b>','<b>β 베타 v13.245</b>')
rep('</style>\n\n<header','\n'+rd('v278.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w278.js')+s[i:]
