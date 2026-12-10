# ---------- v13.117 (patch.py 안에서 exec): ⚖ 몸 그래프 열 때 부분 그림 버벅임 막기 + 이번 주 평균 목표 선 그래프 밖으로 + 먹기·잠·움직임 막대 값 (w216·v216.css 끼우기, w192 직접) ----------
rep('<b>β 베타 v13.116</b>','<b>β 베타 v13.117</b>')
rep('</style>\n\n<header','\n'+rd('v216.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w216.js')+s[i:]
