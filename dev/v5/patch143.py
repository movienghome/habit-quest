# ---------- v13.63 (patch.py 안에서 exec): w179 할 일 추가 창 목록·관리·중요도·영역 칩+드롭다운 (v179.css) ----------
rep('</style>\n\n<header','\n'+rd('v179.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w179.js')+s[i:]
