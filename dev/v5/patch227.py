# ---------- v13.146 (patch.py 안에서 exec): 🧽 주기 바꾸기 메뉴 정리 — 시작일·끝낸 뒤 N일·요일/날짜/주 N회 (w232·v232.css 끼우기, w221 끝낸 뒤 프리셋 직접) ----------
rep('<b>β 베타 v13.145</b>','<b>β 베타 v13.146</b>')
rep('</style>\n\n<header','\n'+rd('v232.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w232.js')+s[i:]
