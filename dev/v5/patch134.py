# ---------- v13.57 (patch.py 안에서 exec): w165 홈 배치 1단·2단 따로 저장 · w166 충동 적기 편집·대응 여러 개 순서 (v166.css) ----------
rep('</style>\n\n<header','\n'+rd('v166.css')+rd('v167.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w165.js')+'\n'+rd('w166.js')+'\n'+rd('w167.js')+s[i:]
rep('<b>β 베타 v13.56</b>','<b>β 베타 v13.57</b>')
