# ---------- v13.177 (patch.py 안에서 exec): 시나리오 점검 — 카드 🎁 보너스(하루 n타임·주 n일) + 뽀모도로 첫 타임 구슬 두 번 들어가던 것 — w240·v240.css 새 ----------
rep('<b>β 베타 v13.176</b>','<b>β 베타 v13.177</b>')
rep('</style>\n\n<header','\n'+rd('v240.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w240.js')+s[i:]
