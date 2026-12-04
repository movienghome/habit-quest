# ---------- v13.70 (patch.py 안에서 exec): w186 기록하기 카드 타일 정리 · 카드 영역·점수 한 번 고치기 (v186.css) ----------
rep('<b>β 베타 v13.69</b>','<b>β 베타 v13.70</b>')
rep('</style>\n\n<header','\n'+rd('v186.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w186.js')+s[i:]
