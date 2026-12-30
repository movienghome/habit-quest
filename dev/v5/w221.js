/* ================= v13.125 (w221): 할 일 상세 📅 날짜·시간·반복 칸 = 한 문장(C안, 사용자 12/10) =================
   맨 끝 모듈. `.tpanel[data-p=when]` 맨 위에 `오늘 12.10 종일 에 하고, 끝낸 뒤 7일 지나면 다시` 문장을 만들고, 밑줄(알약)을 누르면 그 자리에서 아래로 펼침(날짜·시간·반복, 한 번에 하나).
   원래 칸(날짜·시간·빠른 날짜·반복 select)은 지우지 않고 숨기기만 → `tsRead`가 값을 그대로 읽음. 바꿀 땐 `tsRead()`→할 일 값 고침→`tsCommit(true,false)`.
   기본값: 종일(시간 없음). 시간 정함을 누르면 시작 = 오늘이면 지금 다음 30분·아니면 마지막에 쓴 시각(기본 9시), 걸림 = 마지막에 쓴 분(기본 30). '끝내고 N일 뒤'의 N은 마지막에 쓴 값.
   ＋마감일·＋여러 날·＋점검일(w78 칩)은 그대로. 반복의 요일·주 N번·직접 입력(`.repbox`)은 반복 펼침 안으로 옮김. */
(function(){
var O221={id:null,p:null};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const cur=()=>TASKS[(sheetCtx||{}).task];
const mut=fn=>{const t=cur();if(!t)return;tsRead();fn(t);tsCommit(true,false)};
const half=()=>{const d=new Date();let m=Math.ceil((d.getHours()*60+d.getMinutes())/30)*30;if(m>23*60+30)m=23*60+30;return hm(m)};
const dayTxt=k=>{if(!k)return '날짜 없이';const r=dueLabel(k);return (r==='오늘'||r==='내일'||r==='모레'||r==='어제')?r+' '+fmtD(k):r};
function weekend(td){let d=addDays(weekStart(td),5);return d<td?addDays(d,7):d}
function timeTxt(t){if(!t.time)return t.dur?`종일 · ${t.dur}분`:'종일';const e=t.dur?hm(toMin(t.time)+(+t.dur)):'';return ampm(t.time)+(e?' – '+ampm(e):'')}
function repTail(t){const r=t.rep;
  if(!r||!r.f)return `<button type="button" class="p221" data-c221="rep" aria-expanded="${O221.p==='rep'}">반복 안 함</button>`;
  if(r.f==='d'&&r.after)return `끝낸 뒤 <button type="button" class="p221" data-c221="rep" aria-expanded="${O221.p==='rep'}">${+r.i||1}일</button> 지나면 다시`;
  return `<button type="button" class="p221" data-c221="rep" aria-expanded="${O221.p==='rep'}">🔁 ${esc(repLabel(r))}</button> 반복`}
var M221=null;
function cal221(t){const td=dateKey(),sel=t.due||'',mk=M221||(sel||td).slice(0,7),ws=weekStartD(mk+'-01'),nm=mAdd221(mk,1)+'-01';let cells='';
  for(let i=0;i<42;i++){const k=addDays(ws,i);if(i>=35&&k>=nm)break;const inm=k.slice(0,7)===mk,on=k===sel;
    cells+=`<button type="button" class="rc132d c221d${inm?'':' o'}${on?' on221':''}${k===td?' td':''}" data-c221="due:${k}" aria-pressed="${on}" aria-label="${esc(k)}">${+k.slice(8)}</button>`}
  const [yy,mm]=mk.split('-');
  return `<div class="cal221"><div class="ch221"><button type="button" class="ib" data-c221="m:-1" aria-label="이전 달">‹</button><b>${+yy}년 ${+mm}월</b><button type="button" class="ib" data-c221="m:1" aria-label="다음 달">›</button></div><div class="rc132g">${(window.WKH71?WKH71():['일','월','화','수','목','금','토']).map(d=>`<span class="rc132w">${d}</span>`).join('')}${cells}</div></div>`}
function mAdd221(mk,n){const [y,m]=mk.split('-').map(Number),d=new Date(y,m-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function build(t){
  const td=dateKey(),r=t.rep&&t.rep.f,P=O221.p;
  const sent=`<div class="s221"><button type="button" class="p221" data-c221="date" aria-expanded="${P==='date'}">${esc(dayTxt(t.due))}</button> <button type="button" class="p221" data-c221="time" aria-expanded="${P==='time'}">${esc(timeTxt(t))}</button>${t.due?(r?' 에 하고,':' 에 해요'):''}${r||!t.due?'<br>':' · '}${repTail(t)}</div>`;
  let pan='';
  if(P==='date'){
    const L=[['오늘',td],['내일',addDays(td,1)],['주말',weekend(td)],['다음 주',addDays(weekStart(td),7)],['날짜 없음','']];
    pan=`<div class="d221">${cal221(t)}<div class="row q221">${L.map(([l,k])=>`<button type="button" class="chipbtn" data-c221="due:${k}" aria-pressed="${(t.due||'')===k}">${l}</button>`).join('')}</div></div>`}
  else if(P==='time'){
    const dur=[15,30,60,90,120],e=t.time&&t.dur?hm(toMin(t.time)+(+t.dur)):'';
    pan=`<div class="d221"><div class="seg"><button type="button" data-c221="allday" aria-pressed="${!t.time}">종일</button><button type="button" data-c221="timed" aria-pressed="${!!t.time}">시간 정함</button></div>
      ${t.time?`<div class="row" style="gap:6px"><input type="time" data-c221i="start" value="${t.time}" aria-label="시작 시각"><span class="muted">–</span><input type="time" data-c221i="end" value="${e}" aria-label="끝 시각"></div>`:''}
      <div class="row" style="gap:6px"><span class="tiny muted">걸리는 시간</span>${dur.map(n=>`<button type="button" class="chipbtn" data-c221="dur:${n}" aria-pressed="${+t.dur===n}">${n>=60&&n%60===0?n/60+'시간':n+'분'}</button>`).join('')}</div></div>`}
  else if(P==='rep'){
    const wdn=WDK[(t.rep&&t.rep.f==='w'&&(t.rep.wd||[]).length===1)?t.rep.wd[0]:dowOf(t.due||td)],mdn=+(t.due||td).slice(8),cp=repPresetOf(t);
    const L=[['','안 함'],['d','매일'],['wd','평일'],['we','주말'],['w','매주 '+wdn],['w2','격주 '+wdn],['m','매월 '+mdn+'일'],['y','매년'],['x','주 N번'],['after','끝낸 뒤 N일'],['custom','직접…']];
    pan=`<div class="d221"><div class="row">${L.map(([k,l])=>`<button type="button" class="chipbtn" data-c221="rep:${k}" aria-pressed="${cp===k}">${l}</button>`).join('')}</div>
      ${cp==='after'?`<div class="row" style="gap:10px"><div class="step221"><button type="button" data-c221="n:-1" aria-label="하루 줄이기">−</button><b>${+t.rep.i||1}</b><button type="button" data-c221="n:1" aria-label="하루 늘리기">＋</button></div><span>일 뒤에 다시 <span class="tiny muted">(끝낸 날부터 셈)</span></span></div><div class="row" style="gap:6px">${[3,7,14,15,21,30].map(n=>`<button type="button" class="chipbtn" data-c221="n=${n}" aria-pressed="${+t.rep.i===n}">${n}일</button>`).join('')}</div>`:''}
      <div class="rb221"></div></div>`}
  const nx=r?`<div class="n221 tiny muted">다음 차례 ${esc(dueLabel(t.due)||'—')}${t.last?` · 마지막 ${esc(fmtD(t.last))}(${esc(dueLabel(t.last))})`:''}${t.cnt?` · 지금까지 ${t.cnt}번`:''}</div>`:'';
  return `<div class="c221">${sent}${pan}${nx}</div>`}
function deco(){
  const sc=$('sheetC'),t=cur();if(!sc||!t||!$('tsTitle'))return;
  if(O221.id!==t.id)O221={id:t.id,p:null};
  const w=sc.querySelector('.tpanel[data-p="when"]');if(!w||w.querySelector('.c221'))return;
  if(!$('tsDue')||!$('tsTime')||!$('tsRepSel')||!w.contains($('tsDue')))return;
  const H=e=>{if(e)e.classList.add('h221')};
  H($('tsDue').closest('label'));H($('tsTime').closest('.f'));H($('tsRepSel').closest('.row'));
  const q=w.querySelector('[data-tsdue]');if(q)H(q.closest('.row'));
  w.querySelectorAll('.a78[data-p78="time"],.a78[data-p78="rep"]').forEach(b=>b.classList.add('hid78'));
  const rb=w.querySelector('.repbox');
  if(rb){const il=$('tsRepI');if(il)H(il.closest('label'));const p=[...rb.children].reverse().find(c=>c.tagName==='P');H(p)}
  const hd=w.querySelector(':scope>.tph');if(hd)hd.insertAdjacentHTML('afterend',build(t));else w.insertAdjacentHTML('afterbegin',build(t));w.classList.add('w221');
  const slot=w.querySelector('.rb221');if(slot&&rb)slot.appendChild(rb);else if(rb)H(rb)}
drawTaskSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(drawTaskSheet);

document.addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;const b=T.closest('[data-c221]');if(!b)return;
  e.preventDefault();e.stopPropagation();const t=cur();if(!t)return;const k=b.dataset.c221,td=dateKey();
  if(k.startsWith('m:')){const t0=cur();M221=mAdd221(M221||(t0.due||td).slice(0,7),+k.slice(2));const y=$('sheetC').scrollTop;tsRead();drawTaskSheet();$('sheetC').scrollTop=y;return}
  if(k==='date'||k==='time'||k==='rep'){O221.p=O221.p===k?null:k;M221=null;const y=$('sheetC').scrollTop;tsRead();drawTaskSheet();$('sheetC').scrollTop=y;return}
  if(k.startsWith('due:')){const nd=k.slice(4)||null;M221=null;mut(x=>{if(x.due&&x.due<=td&&nd&&nd>x.due)x.skull=(x.skull||0)+1;x.due=nd;if(!nd)x.time=null});return}
  if(k==='allday'){mut(x=>{x.time=null});return}
  if(k==='timed'){mut(x=>{if(!x.due)x.due=td;const d=+x.dur||+LS('hq221d')||30;x.time=x.due===td?half():(LS('hq221s')||'09:00');x.dur=d});return}
  if(k.startsWith('dur:')){const n=+k.slice(4);mut(x=>{x.dur=+x.dur===n?null:n;if(x.dur)LS('hq221d',String(x.dur))});return}
  if(k.startsWith('rep:')){const v=k.slice(4);mut(x=>{if(v==='custom'){ui.repCustom=x.id;return}ui.repCustom=null;setRepPreset(x,v);if(v==='after'){x.rep.i=Math.max(1,+LS('hq221n')||3)}});if(v)O221.p='rep';else O221.p=null;if(v==='custom'||v)drawTaskSheet();return}
  if(k.startsWith('n:')||k.startsWith('n=')){const d=k[1]===':'?+k.slice(2):0,v=k[1]==='='?+k.slice(2):0;mut(x=>{if(!x.rep)return;x.rep.i=Math.min(99,Math.max(1,k[1]===':'?(+x.rep.i||1)+d:v));LS('hq221n',String(x.rep.i))});return}
},true);
document.addEventListener('change',e=>{const T=e.target;if(!T||!T.dataset||!T.dataset.c221i)return;e.stopPropagation();const k=T.dataset.c221i,v=T.value;
  if(k==='due'){mut(x=>{const nd=v||null;if(x.due&&x.due<=dateKey()&&nd&&nd>x.due)x.skull=(x.skull||0)+1;x.due=nd;if(!nd)x.time=null});return}
  if(k==='start'){mut(x=>{if(!v)return;x.time=v;if(!x.dur)x.dur=+LS('hq221d')||30;LS('hq221s',v)});return}
  if(k==='end'){mut(x=>{if(!v||!x.time)return;let d=toMin(v)-toMin(x.time);if(d<=0)d+=1440;x.dur=d;LS('hq221d',String(d))});return}
},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['📅 날짜·시간·반복 한 문장','할 일 → 할 일 상세 → 📅 칩 → 문장의 알약 누르기','`오늘 12.10 종일 에 하고, 끝낸 뒤 7일 지나면 다시` — 알약(날짜·시간·반복)을 누르면 그 자리에서 아래로 펼쳐요. 기본은 종일이고, 시간 정함은 지금 다음 30분·마지막에 쓴 걸름 시간으로 시작해요.']])}})(F67);
})();
