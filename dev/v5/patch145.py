# ---------- v13.65 (patch.py 안에서 exec): w181 홈 HP 좋은/나쁜 날 칩 · 설명 글 ⓘ 접기 (v181.css) ----------
rep('<b>β 베타 v13.64</b>','<b>β 베타 v13.65</b>')
rep('</style>\n\n<header','\n'+rd('v181.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w181.js')+s[i:]
