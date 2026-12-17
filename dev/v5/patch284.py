# ---------- v13.203 (patch.py 안에서 exec): 시간표 종일 칸 끝낸 일퀘·습관 낱개 칩을 일퀘 줄·습관 줄로 합침 — w256·v256.css 새 ----------
rep('<b>β 베타 v13.202</b>','<b>β 베타 v13.203</b>')
rep('</style>\n\n<header','\n'+rd('v256.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w256.js')+s[i:]
