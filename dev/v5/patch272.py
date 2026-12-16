# ---------- v13.191 (patch.py 안에서 exec): 🔮 구슬 통계 시트 + 12/15 시나리오 구슬 보충·묶인 타임 쪼개기 한 번짜리 — w247·v247.css 새 · w242 fixDay242·fixScore242 ----------
rep('<b>β 베타 v13.190</b>','<b>β 베타 v13.191</b>')
rep('</style>\n\n<header','\n'+rd('v247.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w247.js')+s[i:]
