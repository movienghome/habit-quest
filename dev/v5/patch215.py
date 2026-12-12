# ---------- v13.134 (patch.py 안에서 exec): 🍰 충동 창 다시 정리 (w227·v227.css 끼우기) ----------
rep('<b>β 베타 v13.133</b>','<b>β 베타 v13.134</b>')
rep('</style>\n\n<header','\n'+rd('v227.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w227.js')+s[i:]
