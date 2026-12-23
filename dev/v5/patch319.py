# ---------- v13.237 (patch.py 안에서 exec): ✎ 편집 화면 새 단장 2단계 — 표→줄+편집 창·값 알약·스위치·위험 묶음·일퀘 요일 폰 맞춤 — w274·v274.css 새 ----------
rep('<b>β 베타 v13.236</b>','<b>β 베타 v13.237</b>')
rep('</style>\n\n<header','\n'+rd('v274.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w274.js')+s[i:]
