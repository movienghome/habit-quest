# ---------- v13.132 (patch.py 안에서 exec): 끝낸 ✓ 블록 길이 조정 (w225·v225.css 끼우기, w105 시각 창에 걸린 분 칸) ----------
rep('<b>β 베타 v13.131</b>','<b>β 베타 v13.132</b>')
rep('</style>\n\n<header','\n'+rd('v225.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w225.js')+s[i:]
