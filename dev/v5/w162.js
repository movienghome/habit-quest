/* v13.53 (12/2 밤 사용자 "3번(읽기 한도)은 코드로 못 줄이니 1번(돌아보기 화면 손보기)" — 11/9 메모 E1·E2·E3, 전부 읽기 전용):
   ① 돌아보기 → 📊 통계 → 컨디션 달력: 칸을 누르면(폰은 톡, PC는 클릭·Enter) 그날 요약 창 `cal162:날짜` — HP · 영역별 변화 · 깎인 것/오른 것 3개씩 · 📜 전투 기록에서 보기
   ② 몸 화면 몸무게 추세·컨디션 흐름 그래프: 점(칸)을 누르면/올리면 말풍선 — 날짜 · 값 · 7일 평균 / HP · 가장 큰 ▼ ▲
   ③ 여정 → 📜 전투 기록: 날짜마다 접히는 카드(맨 위 날만 펼침 · 줄에 ♥HP ▲▼⚡ 개수) + `모두 펼치기/접기`
   값은 새로 만들지 않고 이미 있는 것(`data146`·`overallOf`·`weightAvg7`·DAYS 기록)만 읽음. 새 저장 키 없음(펼침 상태는 `ui.bd162`, 새로고침하면 처음대로). */
(function(){
const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(Math.round(v));
const lab=k=>fmtD(k)+'('+wdOf(k)+')';
const hdr=k=>fmtD(k)+' ('+wdOf(k)+')';          // 전투 기록 날짜 머리글과 같은 글자
function brief162(k){
  const dd=DAYS[k];if(!dd||!hasData(dd))return null;
  let hp=null;try{hp=overallOf(dd)}catch(e){}
  let D=null;try{D=window.data146&&window.data146(dd)}catch(e){}
  let downs,ups,start=null,ar=[];
  if(D){downs=D.downs.map(x=>({n:x.n,v:x.v}));ups=D.ups.map(x=>({n:x.n,v:x.v}));start=D.start;ar=D.ar.filter(a=>Math.round(a.v)).map(a=>({n:a.n,v:a.v}))}
  else{const g={};(dd.entries||[]).forEach(e=>{const c=+e.cond||0;if(!c)return;const n=e.name||'기록';g[n]=(g[n]||0)+c});
    const L=Object.keys(g).map(n=>({n,v:g[n]}));downs=L.filter(x=>x.v<0).sort((a,b)=>a.v-b.v);ups=L.filter(x=>x.v>0).sort((a,b)=>b.v-a.v)}
  const es=dd.entries||[];let brave=0;es.forEach(e=>{try{if(isBrave(e))brave++}catch(x){}});
  return{k,hp,start,ar,downs,ups,n:es.length,brave,old:!D}}
window.brief162=brief162;

/* ---------- ① 컨디션 달력 칸 누르기 ---------- */
function heat162(){const h=document.getElementById('heat');if(!h)return;
  h.querySelectorAll('rect').forEach(r=>{if(r.dataset.d162)return;const t=r.querySelector('title'),m=t&&/^(\d{4}-\d\d-\d\d)/.exec(t.textContent||'');if(!m)return;
    r.dataset.d162=m[1];r.setAttribute('role','button');r.setAttribute('tabindex','0');r.style.cursor='pointer'})}
renderStats=(function(prev){return function(){const r=prev.apply(this,arguments);try{heat162()}catch(e){console.error(e)}return r}})(renderStats);
function openCal162(el){const b=el.getBoundingClientRect();lastPt={x:b.left+b.width/2,y:b.bottom};openInfo('cal162:'+el.dataset.d162)}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('[data-d162]');if(!r)return;e.preventDefault();openCal162(r)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const r=e.target&&e.target.closest&&e.target.closest('[data-d162]');if(!r)return;e.preventDefault();openCal162(r)});
function calInfo162(k){
  const B=brief162(k),ttl=hdr(k);
  if(!B)return{kind:'📅 컨디션 달력',t:esc(ttl),b:'<p class="small muted">이 날은 기록이 없어요.</p>'};
  const row=x=>`<div class="r162"><span>${esc(x.n)}</span><b class="num">${sg(x.v)}</b></div>`;
  const part=(arr,ic,none)=>{if(!arr.length)return `<div class="sh162 muted"><b>${none}</b></div>`;
    const s=arr.reduce((t,x)=>t+x.v,0),top=arr.slice(0,3),rest=arr.length-top.length;
    return `<div class="sh162"><b>${ic} ${ic==='▼'?'깎인':'오른'} 것 ${arr.length}건</b><b class="num">${sg(s)}</b></div>${top.map(row).join('')}${rest>0?`<div class="tiny muted">그 밖에 ${rest}건 · 전투 기록에서 볼 수 있어요</div>`:''}`};
  const eq=`<div class="eq162"><span class="q162">♥ HP <b class="num">${B.hp==null?'—':B.hp}</b></span>`
    +(B.start!=null?`<span class="tiny muted">시작 ${B.start}${B.ar.map(a=>' · '+esc(a.n)+' '+sg(a.v)).join('')}</span>`:'')+'</div>';
  return{kind:'📅 컨디션 달력',t:esc(ttl),b:`<div class="cd162">${eq}${part(B.downs,'▼','▼ 깎인 기록 없음')}${part(B.ups,'▲','▲ 오른 기록 없음')}
    <div class="tiny muted">기록 ${B.n}개${B.brave?` · ⚡ 용기 ${B.brave}번`:''}${B.old?' · 옛 규칙 날이라 영역 변화를 기록 합으로 보여요':''}</div>
    <div class="row"><button class="btn ghost sm" data-go162="${k}">📜 전투 기록에서 보기</button></div></div>`}}
infoFor=(function(prev){return function(k){if(typeof k==='string'&&k.startsWith('cal162:'))return calInfo162(k.slice(7));return prev.apply(this,arguments)}})(infoFor);
/* 달력 창 → 전투 기록의 그날 카드를 펼쳐서 보여 줌 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-go162]');if(!b)return;e.preventDefault();e.stopPropagation();
  const k=b.dataset.go162;try{closeInfo()}catch(x){}
  const r=lastNDates(7).includes(k)?7:lastNDates(30).includes(k)?30:'all';
  ui.blog={k:'all',r,n:r===7?10:r===30?31:999};(ui.bd162||(ui.bd162={}))[hdr(k)]=true;
  if(curView()==='journey')renderBlog();else location.hash='journey';
  setTimeout(()=>{try{renderBlog()}catch(x){}const d=[...document.querySelectorAll('details.bday162')].find(x=>x.dataset.k162===hdr(k));if(d)d.scrollIntoView({block:'center',behavior:'smooth'})},220)},true);

/* ---------- ② 그래프 점 누르면/올리면 값 말풍선 ---------- */
lineChart=(function(prev){return function(points,o){
  const svg=prev.apply(this,arguments);
  try{o=o||{};const keys=(o.lines||[]).map(l=>l.key),ty=keys.includes('w')?'w':keys.includes('c')?'c':'';if(!ty||!points||!points.length)return svg;
    const w=o.w||640,h=o.h||220,padL=44,padR=14,padT=14,padB=28,iw=w-padL-padR,ih=h-padT-padB,n=points.length,X=i=>padL+(n<=1?iw/2:i*iw/(n-1)),st=n>1?iw/(n-1):iw;
    const hits=points.map((p,i)=>`<rect class="ht162" x="${(X(i)-st/2).toFixed(1)}" y="${padT}" width="${st.toFixed(1)}" height="${ih}" fill="transparent" data-ty="${ty}" data-k="${p.date}" data-x="${X(i).toFixed(1)}"/>`).join('');
    return svg.replace(/<\/svg>$/,`<line class="gl162" y1="${padT}" y2="${h-padB}" x1="0" x2="0" visibility="hidden"/>${hits}</svg>`)}catch(e){console.error(e);return svg}}})(lineChart);
function tipText(r){const k=r.dataset.k,ty=r.dataset.ty,dd=DAYS[k];
  if(ty==='w'){const w=dd&&dd.weight,a=weightAvg7(k);return lab(k)+' · '+(w?w+' kg':'몸무게 기록 없음')+(a!=null?' · 7일 평균 '+a.toFixed(1)+' kg':'')}
  const B=brief162(k);if(!B)return lab(k)+' · 기록 없음';
  return lab(k)+' · ♥ HP '+(B.hp==null?'—':B.hp)+(B.downs[0]?' · ▼ '+B.downs[0].n+' '+sg(B.downs[0].v):'')+(B.ups[0]?' · ▲ '+B.ups[0].n+' '+sg(B.ups[0].v):'')}
let tipEl=null;
function hideTip(){if(tipEl)tipEl.hidden=true;document.querySelectorAll('.gl162').forEach(l=>l.setAttribute('visibility','hidden'))}
function showTip(r){
  if(!tipEl){tipEl=document.createElement('div');tipEl.id='lt162';tipEl.setAttribute('role','status');document.body.appendChild(tipEl)}
  tipEl.textContent=tipText(r);tipEl.hidden=false;
  const gl=r.ownerSVGElement&&r.ownerSVGElement.querySelector('.gl162');if(gl){document.querySelectorAll('.gl162').forEach(l=>l.setAttribute('visibility','hidden'));gl.setAttribute('x1',r.dataset.x);gl.setAttribute('x2',r.dataset.x);gl.setAttribute('visibility','visible')}
  const b=r.getBoundingClientRect(),t=tipEl.getBoundingClientRect(),W=innerWidth;
  let x=b.left+b.width/2-t.width/2,y=b.top-t.height-6;if(y<8)y=b.bottom+6;
  tipEl.style.left=Math.max(8,Math.min(W-t.width-8,x))+'px';tipEl.style.top=y+'px'}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest&&e.target.closest('.ht162');if(r)showTip(r)});
document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;if(e.target.closest&&e.target.closest('.ht162')&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.ht162')))hideTip()});
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.ht162');if(r){showTip(r);return}if(tipEl&&!tipEl.hidden)hideTip()});
addEventListener('scroll',()=>{if(tipEl&&!tipEl.hidden)hideTip()},true);addEventListener('hashchange',hideTip);

/* ---------- ③ 전투 기록 날짜 카드 ---------- */
function isoOf(key){let best=null;for(const k in DAYS){if(hdr(k)===key&&(!best||k>best))best=k}return best}
function blog162(h){
  const t=document.createElement('template');t.innerHTML=h;const days=[...t.content.querySelectorAll('.bday58')];if(!days.length)return h;
  const S=ui.bd162||(ui.bd162={}),force=!!ui.b66;
  days.forEach((d,i)=>{const hb=d.querySelector(':scope>.ptitle b'),hm=d.querySelector(':scope>.ptitle span'),ul=d.querySelector(':scope>ul');if(!hb||!ul)return;
    const key=hb.textContent.trim(),lis=[...ul.children],c=n=>lis.filter(li=>li.querySelector('.mk.'+n)).length,g=c('good'),b=c('bad'),br=c('brave');
    let hp='';const iso=isoOf(key);if(iso){try{hp=overallOf(DAYS[iso])}catch(e){}}
    const open=force||(S[key]!==undefined?S[key]:i===0);
    const det=document.createElement('details');det.className='bday162';det.dataset.k162=key;if(open)det.open=true;
    det.innerHTML=`<summary><b class="dt162">${esc(key)}</b>${hp!==''?`<span class="hp162 num">♥ ${hp}</span>`:''}<span class="cn162 num">${[g?'▲'+g:'',b?'▼'+b:'',br?'⚡'+br:''].filter(Boolean).join(' ')}</span><span class="mt162 tiny muted num">${esc(hm?hm.textContent:'')}</span></summary>`;
    det.appendChild(ul);d.replaceWith(det)});
  const ds=[...t.content.querySelectorAll('details.bday162')],p=[...t.content.querySelectorAll('p.small')].find(x=>/합계/.test(x.textContent));
  if(p&&ds.length>1){const allOpen=ds.every(x=>x.open);p.insertAdjacentHTML('beforeend',` <button type="button" class="chipbtn" data-bd162="1">${allOpen?'모두 접기':'모두 펼치기'}</button>`)}
  return t.innerHTML}
blogHTML=(function(prev){return function(){const h=prev.apply(this,arguments);try{return blog162(h)}catch(e){console.error(e);return h}}})(blogHTML);
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('bday162'))(ui.bd162||(ui.bd162={}))[d.dataset.k162]=d.open},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bd162]');if(!b)return;e.preventDefault();e.stopPropagation();
  const ds=[...document.querySelectorAll('details.bday162')],S=ui.bd162||(ui.bd162={}),allOpen=ds.every(d=>d.open);ds.forEach(d=>{S[d.dataset.k162]=!allOpen});renderBlog()},true);
/* ---------- 폰: 그래프(폭 460px 이상)가 칸보다 넓어 맨 오른쪽 = 오늘이 잘려 보였음 → 처음엔 오른쪽 끝(최근)을 보여 주고, 사용자가 민 자리는 다시 그려도 유지
   (몸 화면이 숨겨진 채 그려지면 너비가 0이라 보일 때·그린 직후 한 번 더 맞춤) ---------- */
function end162(){['wChart','cChart'].forEach(id=>{const el=$(id);if(!el||el.dataset.u162||!el.clientWidth)return;
  if(!el.dataset.sc162){el.dataset.sc162='1';el.addEventListener('scroll',()=>{if(!el._auto162)el.dataset.u162='1'})}
  el._auto162=true;el.scrollLeft=el.scrollWidth;setTimeout(()=>{el._auto162=false},80)})}
renderBody=(function(prev){return function(){
  const ids=['wChart','cChart'],st=ids.map(id=>{const el=$(id);return el&&el.dataset.u162?el.scrollLeft:null});
  const r=prev.apply(this,arguments);
  try{ids.forEach((id,i)=>{const el=$(id);if(el&&st[i]!=null&&el.clientWidth)el.scrollLeft=st[i]});end162();setTimeout(end162,150)}catch(e){console.error(e)}
  return r}})(renderBody);
addEventListener('hashchange',()=>setTimeout(end162,120));
})();
