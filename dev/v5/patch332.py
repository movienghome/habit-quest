# ---------- v13.250 (12/25): 기록하기 카드 아이콘 + 이름 14px (w281·v281.css 새) ----------
rep('<b>β 베타 v13.249</b>','<b>β 베타 v13.250</b>')
rep('</style>\n\n<header','\n'+rd('v281.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w281.js')+s[i:]
