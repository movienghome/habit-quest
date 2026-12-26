# ---------- v13.251 (12/26): 카드 우클릭 메뉴 — 날짜 변경 옆 빠른 선택·더 보기 없앰·쪼개기 바로 (w282·v282.css 새) ----------
rep('<b>β 베타 v13.250</b>','<b>β 베타 v13.251</b>')
rep('</style>\n\n<header','\n'+rd('v282.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w282.js')+s[i:]
