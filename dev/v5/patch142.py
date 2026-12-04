# ---------- v13.63 (patch.py 안에서 exec): w178 월 달력 날짜 카드(칸 옆) · 두 번/길게 = 할 일 추가 (v178.css) ----------
rep('</style>\n\n<header','\n'+rd('v178.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w178.js')+s[i:]
