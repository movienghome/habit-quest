# ---------- v13.68 (patch.py 안에서 exec): w184 홈 정리 — 용기·경보 칩 · 지금 어때/하면 좋은 것 탭 · 빠른 기록 합치기 · 접힌 칸 요약 · 폰 배치 한 번 (v184.css) ----------
rep('<b>β 베타 v13.67</b>','<b>β 베타 v13.68</b>')
rep('</style>\n\n<header','\n'+rd('v184.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w184.js')+s[i:]
