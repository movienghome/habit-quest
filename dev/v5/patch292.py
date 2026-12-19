# ---------- v13.211 (patch.py 안에서 exec): 기기 간 동기화 뒤틀림 점검 — w259 새 ----------
rep('<b>β 베타 v13.210</b>','<b>β 베타 v13.211</b>')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w259.js')+s[i:]
