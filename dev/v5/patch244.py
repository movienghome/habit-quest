# ---------- v13.163 (patch.py 안에서 exec): ✎ 편집 화면 새 단장 1단계 — 첫 화면 목록·머리줄·행동 카드·도파민 메뉴판·나쁜 행동 점수 이동 — w235·v235.css 새 ----------
rep('<b>β 베타 v13.162</b>','<b>β 베타 v13.163</b>')
rep('</style>\n\n<header','\n'+rd('v235.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w235.js')+s[i:]
