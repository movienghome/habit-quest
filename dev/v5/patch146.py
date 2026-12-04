# ---------- v13.66 (patch.py 안에서 exec): w182 옵션 용기 · 📏 하루 합계 · 카드 정리 한 번 (v182.css) + w148·w151 직접 ----------
rep('<b>β 베타 v13.65</b>','<b>β 베타 v13.66</b>')
rep('</style>\n\n<header','\n'+rd('v182.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w182.js')+s[i:]
