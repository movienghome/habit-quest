# ---------- v13.204 (patch.py 안에서 exec): Eos 루틴 몸무게 어제 대비 팝업 — w257 새 ----------
rep('<b>β 베타 v13.203</b>','<b>β 베타 v13.204</b>')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w257.js')+s[i:]
