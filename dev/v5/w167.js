/* ---- v13.57 (w167.js): 할 일 상세 메모 서식 + 작은 이미지 (사용자 12/3 요청·'서식 + 작게 줄인 이미지' 선택) ----
   글은 그대로 마크다운(옵시디언 호환): **굵게** · *기울임* · ==하이라이트== · ~~취소선~~. 메모 위 작은 줄(B I H S 🖼)과 단축키(Ctrl+B / Ctrl+I / Ctrl+Shift+H)로 선택한 글을 감쌈.
   서식이 든 메모는 w79의 '보기 모습'(.nv79)으로 보임(눌러서 고침). 하이라이트는 노랑 바탕+밑줄(색 말고 모양도 다름).
   이미지: 할 일마다 최대 3장, 긴 변 800px·약 100KB 이하 JPEG로 줄여 `t.imgs167=[dataURL]`에 저장(같은 할 일 문서 — 읽기 한도 주의). 썸네일을 누르면 크게/작게, ✕로 지움. */
const FM167=/\*\*[^*\n]+\*\*|==[^=\n]+==|~~[^~\n]+~~|(?:^|[^*\w])\*[^*\s][^*\n]*\*(?![*\w])/;
const fmt167=h=>String(h).replace(/\*\*([^*\n]+?)\*\*/g,'<b>$1</b>').replace(/==([^=\n]+?)==/g,'<mark class="hl167">$1</mark>').replace(/~~([^~\n]+?)~~/g,'<s>$1</s>').replace(/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?![*\w])/g,'$1<i>$2</i>');
nHas79=(function(prev){return function(v){return prev.apply(this,arguments)||FM167.test(String(v||''))}})(nHas79);
nHtml79=(function(prev){return function(v){return fmt167(prev.apply(this,arguments))}})(nHtml79);
function wrap167(mk,ph){const ta=$('tsNote'),t=TASKS[(sheetCtx||{}).task];if(!ta||!t)return;
  if(ta.hidden||ta.style.display==='none'){try{o78(t).nedit=1;note79($('sheetC'),t)}catch(e){}}
  const s=ta.selectionStart,e=ta.selectionEnd,v=ta.value,sel=v.slice(s,e)||ph,L=mk.length;
  if(v.slice(s-L,s)===mk&&v.slice(e,e+L)===mk&&s!==e){ta.value=v.slice(0,s-L)+v.slice(s,e)+v.slice(e+L);ta.setSelectionRange(s-L,e-L)}   // 이미 감쌌으면 풀기
  else{ta.value=v.slice(0,s)+mk+sel+mk+v.slice(e);ta.setSelectionRange(s+L,s+L+sel.length)}
  ta.focus();try{tsCommit(false)}catch(x){console.error(x)}}
/* ☐ 체크박스로: 고른 줄(안 골랐으면 커서 줄) 앞에 `- [ ] `. 점 목록 줄은 `[ ]`만 더함. 고른 줄이 전부 체크박스면 풀어서 글로(토글). 빈 줄은 건너뜀. */
function chkLines167(L){const CB=/^(\s*)[-+*]\s+\[[ xX]\]\s?/,T=L.map((x,i)=>x.trim()?i:-1).filter(i=>i>=0),tg=T.length?T:[0];
  const all=tg.every(i=>CB.test(L[i]));
  return L.map((x,i)=>{if(tg.indexOf(i)<0)return x;if(all)return x.replace(CB,'$1');if(CB.test(x))return x;const m=/^(\s*)(?:[-+*]\s+)?(.*)$/.exec(x);return m[1]+'- [ ] '+m[2]})}
function chk167(){const ta=$('tsNote'),t=TASKS[(sheetCtx||{}).task];if(!ta||!t)return;
  if(ta.hidden||ta.style.display==='none'){try{o78(t).nedit=1;note79($('sheetC'),t)}catch(e){}}
  const v=ta.value,s=ta.selectionStart,e0=ta.selectionEnd,e=(e0>s&&v[e0-1]==='\n')?e0-1:e0,a=v.lastIndexOf('\n',s-1)+1;let b=v.indexOf('\n',e);if(b<0)b=v.length;
  const out=chkLines167(v.slice(a,b).split('\n')).join('\n');
  ta.value=v.slice(0,a)+out+v.slice(b);ta.setSelectionRange(a,a+out.length);ta.focus();try{tsCommit(false)}catch(x){console.error(x)}}
function shrink167(file){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{try{const m=Math.max(im.width,im.height),k=m>800?800/m:1,c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>135000&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}   // base64 약 135KB = 100KB쯤
    res(d)}catch(e){rej(e)}};im.onerror=()=>rej(new Error('img'));im.src=u})}
function bar167(sc,t){const ta=$('tsNote');if(!ta)return;
  if(!sc.querySelector('.tb167')){ta.insertAdjacentHTML('beforebegin',`<div class="tb167" role="toolbar" aria-label="메모 서식"><button type="button" data-f167="**" title="굵게 (Ctrl+B)" aria-label="굵게"><b>B</b></button><button type="button" data-f167="*" title="기울임 (Ctrl+I)" aria-label="기울임"><i>I</i></button><button type="button" data-f167="==" title="하이라이트 (Ctrl+Shift+H)" aria-label="하이라이트"><mark class="hl167">H</mark></button><button type="button" data-f167="~~" title="취소선" aria-label="취소선"><s>S</s></button><button type="button" data-chk167="1" title="체크박스로 (고른 줄 앞에 - [ ] · 다시 누르면 풀기)" aria-label="체크박스로">☐</button><button type="button" data-img167="1" title="이미지 붙이기 (최대 3장)" aria-label="이미지 붙이기">🖼</button><input type="file" accept="image/*" hidden id="f167"></div>`)}
  let g=sc.querySelector('.im167');if(!g){const a=sc.querySelector('.nv79')||ta;a.insertAdjacentHTML('afterend','<div class="im167"></div>');g=sc.querySelector('.im167')}
  const a=t.imgs167||[];g.hidden=!a.length;g.innerHTML=a.map((d,i)=>`<span class="i167"><img src="${d}" alt="메모 이미지 ${i+1}" data-z167="${i}"><button type="button" data-x167="${i}" aria-label="이미지 지우기">✕</button></span>`).join('')}
drawTaskSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{const sc=$('sheetC'),t=TASKS[(sheetCtx||{}).task];if(sc&&t&&$('tsTitle'))bar167(sc,t)}catch(e){console.error(e)}return r}})(drawTaskSheet);
addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('.tb167 button'))e.preventDefault()},true);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;let b;
  if((b=T.closest('[data-f167]'))){e.preventDefault();e.stopPropagation();wrap167(b.dataset.f167,'글');return}
  if(T.closest('[data-chk167]')){e.preventDefault();e.stopPropagation();chk167();return}
  if(T.closest('[data-img167]')){e.preventDefault();e.stopPropagation();const t=TASKS[(sheetCtx||{}).task];if(!t)return;if((t.imgs167||[]).length>=3){toast('이미지는 할 일마다 3장까지예요');return}const f=$('f167');if(f){f.value='';f.click()}return}
  if((b=T.closest('[data-x167]'))){e.preventDefault();e.stopPropagation();const t=TASKS[(sheetCtx||{}).task];if(!t)return;(t.imgs167=t.imgs167||[]).splice(+b.dataset.x167,1);if(!t.imgs167.length)delete t.imgs167;saveTask(t);bar167($('sheetC'),t);return}
  if((b=T.closest('[data-z167]'))){e.preventDefault();e.stopPropagation();b.closest('.i167').classList.toggle('big')}},true);
addEventListener('change',async e=>{const f=e.target;if(!f||f.id!=='f167'||!f.files||!f.files[0])return;const t=TASKS[(sheetCtx||{}).task];if(!t)return;
  try{if((t.imgs167||[]).length>=3)return;const d=await shrink167(f.files[0]);(t.imgs167=t.imgs167||[]).push(d);saveTask(t);bar167($('sheetC'),t);toast('🖼 이미지를 줄여서 붙였어요 (약 '+Math.round(d.length*.75/1024)+'KB)')}catch(x){console.error(x);toast('이미지를 못 붙였어요')}},true);
addEventListener('keydown',e=>{const ta=e.target;if(!ta||ta.id!=='tsNote'||!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();
  if(k==='b'&&!e.shiftKey){e.preventDefault();wrap167('**','글')}else if(k==='i'&&!e.shiftKey){e.preventDefault();wrap167('*','글')}else if(k==='h'&&e.shiftKey){e.preventDefault();wrap167('==','글')}},true);
