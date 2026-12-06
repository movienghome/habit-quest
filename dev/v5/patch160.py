# ---------- v13.79 (patch.py 안에서 exec): 새 스킨 '구름 인디고'(cloud) + 그 스킨에서만 캘린더 정리 — v197.css · w197.js ----------
rep('<b>β 베타 v13.78</b>','<b>β 베타 v13.79</b>')
rep('</style>\n\n<header','\n'+rd('v197.css')+'</style>\n\n<header')
rep("['dusk','노을 크림','#a63d5c','#ffe2b8']];","['dusk','노을 크림','#a63d5c','#ffe2b8'],['cloud','구름 인디고','#4f5bd5','#f5f6fb']];")
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w197.js')+s[i:]
