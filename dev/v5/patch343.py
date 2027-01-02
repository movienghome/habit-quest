# ---------- v13.261 (1/2): 할 일 상세 Shift+Enter → 메모, Tab → 체크리스트 (w286 새) ----------
rep('<b>β 베타 v13.260</b>','<b>β 베타 v13.261</b>')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w286.js')+s[i:]
