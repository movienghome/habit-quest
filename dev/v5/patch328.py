# ---------- v13.246 (12/25): 카드 우클릭 메뉴 정리(B안)·기록하기 영역 중복 빼기·↻ 단추 숨김(w279·v279.css 새) ----------
rep('<b>β 베타 v13.245</b>','<b>β 베타 v13.246</b>')
rep('</style>\n\n<header','\n'+rd('v279.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w279.js')+s[i:]
