# ---------- v13.61 (patch.py 안에서 exec): w174 오늘 한 일 묶음·생활 카드 컨디션 숨김·막대 ✓n·욕실 청소 머리 이음 (v174.css) ----------
rep('</style>\n\n<header','\n'+rd('v174.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w174.js')+s[i:]
rep('<b>β 베타 v13.60</b>','<b>β 베타 v13.61</b>')
