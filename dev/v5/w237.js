/* ---- v13.166 (12/14 사용자 '관리 줄에서 통계가 바로 보이게 · 날짜 시트 열면 달력이 바로 보이게'): w237 ----
   ① 🧽 관리 창 줄(`.d128r`) 아래 글자 끝에 `📊 마지막 11월 28일 (17일 전)`(없으면 `📊 기록 없음`) — 눌러서 열 필요 없이 바로 보임. 누르면 기록 달력·통계(`recCal132`, 상세→통계 두 번 누르던 길은 그대로 둠). 마지막 날 = 이 할 일의 기록(`did144`) 중 가장 최근, 로드된 날에 없으면 `t.last`.
   ② 📅 날짜·시각 정하기 시트(`plSheet126`): 날짜 `<input type=date>`(눌러야 달력이 뜨던 것) 대신 시트 안에 달 달력을 처음부터 펼침(‹ ›로 달 이동, 지난 날은 못 고름, 고른 날 진하게). 오늘·내일·모레 칩은 그대로. */
(function(){
const WD=['일','월','화','수','목','금','토'];
const long=k=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(k||'');return m?`${+m[2]}월 ${+m[3]}일`:''};
window.fmtL237=long;
function lastOf237(t){try{const td=gk76(),dd=window.did144;let L=null;
  if(dd){for(let i=0;i<=400;i++){const k=addDays(td,-i);if(dd(t,k)){L=k;break}}}
  if(!L&&t.last&&t.last<=dateKey())L=t.last;return L}catch(e){return null}}
window.lastHtml237=function(){return ''};   // v13.168: 줄에는 안 보임(사용자 요청) — 마지막 한 날은 📅 시트 안에서만
function open237(b,e){const id=b.dataset.st237;if(!TASKS[id]||typeof recCal132!=='function')return;const r=b.getBoundingClientRect();recCal132(id,e&&e.clientX?e.clientX:r.left,e&&e.clientY?e.clientY:r.bottom)}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-st237]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();open237(b,e)},true);
addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target&&e.target.closest&&e.target.closest('[data-st237]');if(!b)return;e.preventDefault();e.stopPropagation();open237(b,null)},true);

/* ② 놓기 시트 인라인 달력 */
let M237=null,T237=0;   // T237=1: 시각 입력 열림(v13.169, 기본은 `시각 없이 이 날` 칩만)
const mAdd=(mk,n)=>{const [y,m]=mk.split('-').map(Number),d=new Date(y,m-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
function sum237(t){try{const td=gk76(),dd=window.did144,ds=[];if(dd)for(let i=0;i<=365;i++){const k=addDays(td,-i);if(dd(t,k))ds.push(k)}
  const L=ds[0]||(t.last&&t.last<=dateKey()?t.last:null);if(!L)return '<span class="ls237a">📊 아직 한 기록이 없어요</span>';
  const n=diffDays(td,L),n30=ds.filter(k=>k>addDays(td,-30)).length,d90=ds.filter(k=>k>addDays(td,-90));let gap='';
  if(d90.length>=2){const g=[];for(let i=0;i<d90.length-1;i++)g.push(diffDays(d90[i],d90[i+1]));gap=` · 평균 ${Math.round(g.reduce((a,b)=>a+b,0)/g.length*10)/10}일`}
  return `<span class="ls237a">📊 마지막 <b>${long(L)}</b> <em>(${n<=0?'오늘':n===1?'어제':n+'일 전'})</em></span><span class="ls237b">30일 ${n30}번${gap}</span>`}catch(e){return ''}}
function cal237(){const P=PL126,t=TASKS[P.id],td=tdK126(),mk=M237||P.d.slice(0,7),first=mk+'-01',ws=weekStartD(first),nm=mAdd(mk,1)+'-01',dd=window.did144;let cells='';
  for(let i=0;i<42;i++){const k=addDays(ws,i);if(i>=35&&k>=nm)break;const inm=k.slice(0,7)===mk,past=k<=addDays(td,-1)&&k<td,on=k===P.d,did=!!(dd&&t&&k<=dateKey()&&dd(t,k)),cls=`rc132d pc237d${inm?'':' o'}${on?' on237':''}${k===td?' td':''}${did?' dn237':''}`,txt=`${+k.slice(8)}${did?'':''}`;
    cells+=past?`<span class="${cls} pst237" title="${did?esc(fmtD(k))+' · 한 날':''}">${txt}</span>`:`<button type="button" class="${cls}" data-pl237d="${k}" aria-pressed="${on}" aria-label="${esc(fmtD(k))}${did?' 한 날':''} (${WD[new Date(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8)).getDay()]})">${txt}</button>`}
  const [yy,mm]=mk.split('-'),sel=P.d,wd=WD[new Date(+sel.slice(0,4),+sel.slice(5,7)-1,+sel.slice(8)).getDay()];
  return `<div class="pc237"><div class="pc237t small">${sum237(t)}</div><div class="pc237h"><button type="button" class="ib" data-pl237m="-1" aria-label="이전 달"${mk<=mAdd(td.slice(0,7),-12)?' disabled':''}>‹</button><b>${+yy}년 ${+mm}월</b><button type="button" class="ib" data-pl237m="1" aria-label="다음 달">›</button><span class="pc237s">${long(sel)} (${wd})</span></div>
    <div class="rc132g">${WKH71().map(d=>`<span class="rc132w">${d}</span>`).join('')}${cells}</div><div class="tiny muted pc237l"><span class="lg237">✓</span> = 한 날</div></div>`}
plSheet126=(function(prev){return function(id,o){if(!(o&&o.keep)){M237=null;T237=0}const r=prev.apply(this,arguments);
  try{if(!PL126)return r;if(!M237)M237=PL126.d.slice(0,7);
    const sc=document.getElementById('sheetC'),inp=sc&&sc.querySelector('input[data-pl126dv]');if(!inp)return r;
    const row=inp.closest('.pl126r');inp.remove();if(row)row.insertAdjacentHTML('afterend',cal237())
    const tv=sc.querySelector('[data-pl126t]');
    if(tv&&!PL126.m&&!T237){const tr=tv.closest('.pl126r');if(tr)tr.innerHTML='<button type="button" class="chipbtn" data-pl126t0="1" aria-pressed="true">시각 없이 이 날</button><button type="button" class="chipbtn" data-pl237tm="1" aria-pressed="false">⏰ 시각 정하기</button>'}
  }catch(e){console.error(e)}
  return r}})(plSheet126);
window.plSheet126=plSheet126;
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest||!(sheetCtx&&sheetCtx.pl126&&PL126))return;let b;
  if((b=T.closest('[data-pl237tm]'))){e.preventDefault();e.stopPropagation();T237=1;plSheet126(PL126.id,{keep:1});setTimeout(()=>{const i=document.querySelector('#sheetC [data-pl126t]');if(i)i.focus()},30);return}
  if(T.closest('[data-pl126t0]')){T237=0;setTimeout(()=>{if(sheetCtx&&sheetCtx.pl126&&PL126&&!document.querySelector('#sheetC [data-pl237tm]'))plSheet126(PL126.id,{keep:1})},0);return}
  if((b=T.closest('[data-pl237d]'))){e.preventDefault();e.stopPropagation();const tv=document.querySelector('#sheetC [data-pl126t]');if(tv)PL126.m=tv.value;PL126.d=b.dataset.pl237d;M237=PL126.d.slice(0,7);plSheet126(PL126.id,{keep:1});return}
  if((b=T.closest('[data-pl237m]'))){e.preventDefault();e.stopPropagation();if(b.disabled)return;const tv=document.querySelector('#sheetC [data-pl126t]');if(tv)PL126.m=tv.value;M237=mAdd(M237||PL126.d.slice(0,7),+b.dataset.pl237m);plSheet126(PL126.id,{keep:1});return}
},true);
})();
