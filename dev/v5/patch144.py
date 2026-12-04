# ---------- v13.64 (patch.py 안에서 exec): w180 안 함 되돌리기 눈에 띄게 · 영역 묶음 용기 접기 · 자주 쓰는 영역 글자 · 카드로 채운 날 블록 희미 (v180.css) ----------
rep('<b>β 베타 v13.63</b>','<b>β 베타 v13.64</b>')
rep('</style>\n\n<header','\n'+rd('v180.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w180.js')+s[i:]
