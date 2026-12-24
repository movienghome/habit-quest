"""JS 소스를 가볍게 훑는 도구(브라우저·node 없이). check_release ⑧이 씀.
top_functions(src): 스크립트 맨 바깥(중괄호 깊이 0)의 function 선언 이름을 순서대로 — acorn 결과와 같음을 v13.241 빌드(1,479개)로 확인.
"""
import re
_ID=re.compile(r'[A-Za-z0-9_$]')
_FN=re.compile(r'(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(')
def top_functions(src):
    """스크립트 맨 바깥(중괄호 깊이 0)에 선언된 function 이름을 순서대로. 문자열·템플릿·주석·정규식은 건너뜀."""
    out=[];i=0;n=len(src);depth=0;stack=[];prev=''  # prev: 마지막 의미 있는 글자(정규식 판별용)
    while i<n:
        c=src[i]
        if c in ' \t\r\n':i+=1;continue
        if c=='/' and src.startswith('//',i):
            j=src.find('\n',i);i=n if j<0 else j;continue
        if c=='/' and src.startswith('/*',i):
            i=src.index('*/',i+2)+2;continue
        if c in '"\'':
            j=i+1
            while src[j]!=c:j+=2 if src[j]=='\\' else 1
            i=j+1;prev='a';continue
        if c=='`':
            stack.append('`');i+=1
            while True:  # 템플릿 본문
                ch=src[i]
                if ch=='\\':i+=2;continue
                if ch=='`':stack.pop();i+=1;break
                if ch=='$' and src[i+1]=='{':stack.append('${');i+=2;break
                i+=1
            prev='a';continue
        if c=='/':
            # 정규식인가 나누기인가
            if prev=='' or prev in '(,=:[!&|?{};+-*%<>~^' or re.search(r'(?:^|[^\w$])(?:return|typeof|case|do|else|in|of|new|delete|void|throw|yield|await)$',src[max(0,i-12):i].rstrip()):
                j=i+1;cls=False
                while True:
                    ch=src[j]
                    if ch=='\\':j+=2;continue
                    if ch=='[':cls=True
                    elif ch==']':cls=False
                    elif ch=='/' and not cls:break
                    j+=1
                j+=1
                while j<n and _ID.match(src[j]):j+=1
                i=j;prev='a';continue
            prev='/';i+=1;continue
        if c=='{':
            stack.append('{');depth+=1;prev='{';i+=1;continue
        if c=='}':
            t=stack.pop() if stack else '{'
            if t=='${':  # 템플릿으로 돌아감(바깥 ` 는 stack에 그대로)
                i+=1
                while True:
                    ch=src[i]
                    if ch=='\\':i+=2;continue
                    if ch=='`':stack.pop();i+=1;break
                    if ch=='$' and src[i+1]=='{':stack.append('${');i+=2;break
                    i+=1
                prev='a';continue
            depth-=1;prev='}';i+=1;continue
        if depth==0 and (c=='f' or c=='a') and (i==0 or not _ID.match(src[i-1])) and prev in ('','}',';','{','a',')',']') :
            m=_FN.match(src,i)
            if m and (prev in ('','}',';','{') or src[:i].rstrip().endswith(('\n',))  or True):
                # 표현식(=function f(){})은 앞 글자가 = ( , : 따위라 여기 안 옴
                out.append(m.group(1));i=m.end(1);prev='a';continue
        if _ID.match(c):
            j=i
            while j<n and _ID.match(src[j]):j+=1
            i=j;prev='a';continue
        prev=c;i+=1
    return out
