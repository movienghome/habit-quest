# ---------- v13.130 (patch.py 안에서 exec): 🍰 충동 창 다시 정리 (w224·v224.css 끼우기) ----------
rep('<b>β 베타 v13.129</b>','<b>β 베타 v13.130</b>')
rep('</style>\n\n<header','\n'+rd('v224.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w224.js')+s[i:]
