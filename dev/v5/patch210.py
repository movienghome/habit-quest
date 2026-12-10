# ---------- v13.129 (patch.py 안에서 exec): 홈 오늘 칸 다른 날 보기 칩 (w223·v223.css 끼우기, v5g 홈 추가 날짜) ----------
rep('<b>β 베타 v13.128</b>','<b>β 베타 v13.129</b>')
rep('</style>\n\n<header','\n'+rd('v223.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w223.js')+s[i:]
