# ---------- v13.69 (patch.py 안에서 exec): w185 기록 손맛(XP·골드 날아가기·콤보·별) + 기록 고치기 창 '이번 기록 | 🃏 카드 전체' 탭 (v185.css) ----------
rep('<b>β 베타 v13.68</b>','<b>β 베타 v13.69</b>')
rep('</style>\n\n<header','\n'+rd('v185.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w185.js')+s[i:]
