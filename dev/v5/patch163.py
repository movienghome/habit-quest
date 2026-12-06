# ---------- v13.82 (patch.py 안에서 exec): w200 더보기 타일 합치기 · 틱틱 가져오기 칸 숨김
rep('<b>β 베타 v13.81</b>','<b>β 베타 v13.82</b>')
rep('</style>\n\n<header','\n'+rd('v200.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w200.js')+s[i:]
