# ---------- v13.71 (patch.py 안에서 exec): w187 기록할 때 전투 장면(돌진·타격·쫄따구 처치/보스 피해·전리품 → 머리줄 · 콤보 합치기 · 반격) + 전투 연출 크게/작게/끄기 (v187.css) + w185 직접 ----------
rep('<b>β 베타 v13.70</b>','<b>β 베타 v13.71</b>')
rep('</style>\n\n<header','\n'+rd('v187.css')+'</style>\n\n<header')
i=s.rindex('\nroute();boot();\n')
s=s[:i]+'\n'+rd('w187.js')+s[i:]
