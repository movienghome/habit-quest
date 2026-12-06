# ---------- v13.86 (patch.py 안에서 exec): w204 홈 카드 더 합치기(일퀘→오늘 칩 · 맨 아래 접는 칸 이어 붙임 · 뽑기·유리병 숨김 이주) ----------
rep('<b>β 베타 v13.85</b>','<b>β 베타 v13.86</b>')
rep('</style>\n\n<header','\n'+rd('v204.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w204.js')+s[i:]
