# ---------- v13.83 (patch.py 안에서 exec): w201 기록하기 탭 반복 줄 정리 — 영역 제목 오른쪽 ＋ · 용기 카드 안내 줄 없앰 (+ w180 직접: 용기 카드 접기 → 숨김) ----------
rep('<b>β 베타 v13.82</b>','<b>β 베타 v13.83</b>')
rep('</style>\n\n<header','\n'+rd('v201.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w201.js')+s[i:]
