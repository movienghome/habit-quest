# ---------- v13.56 (patch.py 안에서 exec): w164 — 경보판·돌아보기 설명 팝업 · 홈 내일 짜기 칩 늘 보임(w93 직접) ----------
rep('</style>\n\n<header','\n'+rd('v164.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w164.js')+s[i:]
rep('<b>β 베타 v13.55</b>','<b>β 베타 v13.56</b>')
