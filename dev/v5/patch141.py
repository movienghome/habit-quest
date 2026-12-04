# ---------- v13.63 (patch.py 안에서 exec): w177 컨디션 영역 상세 창 정리 · HP 창 영역별 경보 줄 ----------
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w177.js')+s[i:]
