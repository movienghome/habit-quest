/* ================= v13.170 (w238): 🍴 메뉴별 통계 — 돌아보기 → ⚖ 몸 기록 → `📈 먹기·잠·움직임` 바로 밑 `#mn238`
   끼니 기록(`DAYS[k].ml190[]` — x.m 끼니 · x.t 시각 · x.mn 메뉴 글자 `a ×2 / b ×50g`)을 메뉴 이름(수량 ×n·중량 ×50g 뺀 `qb190`)으로 세어 보여 줌.
   기간 칩(4주·12주·전체) · 많이 먹은 순 줄(주당 횟수·총 횟수·끼니 분포 이모지) · 줄을 누르면 최근 8주 막대·잘 먹는 시간대·수량 합계. 읽기만 함(점수·저장 없음). */
(function(){
const SI={b:'🥚',l:'🥗',s:'🧃',d:'🍛'},SN={b:'아침',l:'점심',s:'간식',d:'저녁'},SPL=/\s*[\/,·]\s*/;
let PER=12,OPEN=null,Q='';
const base=x=>typeof qb190==='function'?qb190(x):String(x).replace(/\s*×\s*(?:\d{1,4}(?:\.\d)?\s*g|\d{1,2})$/i,'').trim();
const gram=x=>typeof qg190==='function'?qg190(x):0;   // v13.179: 중량 ×50g
const qty=x=>{const m=/×\s*(\d{1,2})$/.exec(String(x||'').trim());return m?Math.max(1,+m[1]):1};
const wk=k=>{const d=new Date(k+'T12:00:00');return d.getTime()};
function collect(){const today=dateKey(),keys=Object.keys(DAYS).filter(k=>Array.isArray(DAYS[k].ml190)&&DAYS[k].ml190.length).sort();
  const first=keys[0]||today,all=PER===0,from=all?first:addDays(today,-PER*7+1),M={};
  keys.forEach(k=>{if(k<from||k>today)return;DAYS[k].ml190.forEach(x=>{String(x.mn||'').split(SPL).map(s=>s.trim()).filter(Boolean).forEach(raw=>{
    const b=base(raw),q=qty(raw),m=M[b]||(M[b]={n:b,c:0,qs:0,g:0,gn:0,gd:{},ml:{b:0,l:0,s:0,d:0},hr:{},days:{},last:''});
    const g=gram(raw);m.c++;m.qs+=q;if(g>0){m.g+=g;m.gn++;m.gd[k]=(m.gd[k]||0)+g}if(m.ml[x.m]!=null)m.ml[x.m]++;const h=/^(\d{1,2}):/.exec(x.t||'');if(h)m.hr[+h[1]]=(m.hr[+h[1]]||0)+1;m.days[k]=(m.days[k]||0)+1;if(k>m.last)m.last=k})})});
  const days=Math.max(7,Math.round((wk(today)-wk(from))/864e5)+1);return{M,from,today,weeks:days/7}}
const f1=v=>(Math.round(v*10)/10).toString();
function hourTxt(hr){const e=Object.entries(hr);if(!e.length)return '';e.sort((a,b)=>b[1]-a[1]||a[0]-b[0]);const h=+e[0][0];return `${h<12?'오전':'오후'} ${h%12||12}시대`}
function detail(m,st){const t=st.today,bars=[];for(let i=7;i>=0;i--){const e=addDays(t,-i*7),s=addDays(e,-6);let n=0;Object.keys(m.days).forEach(k=>{if(k>=s&&k<=e)n+=m.days[k]});bars.push(n)}
  const mx=Math.max(1,...bars);
  const gb=[];if(m.gn){for(let i=7;i>=0;i--){const e=addDays(t,-i*7),s0=addDays(e,-6);let n=0;Object.keys(m.gd).forEach(k=>{if(k>=s0&&k<=e)n+=m.gd[k]});gb.push(n)}}
  const gmx=Math.max(1,...gb),GF=typeof gfmt190==='function'?gfmt190:(v=>Math.round(v)+'g');
  return `<div class="dt238"><div class="tiny muted">최근 8주 · 주마다 먹은 횟수</div><div class="bs238">${bars.map((n,i)=>`<span title="${n}회"><i style="height:${Math.round(n/mx*34)+(n?3:0)}px"></i><em>${n}</em></span>`).join('')}</div>
  ${m.gn?`<div class="tiny muted">최근 8주 · 주마다 먹은 양(중량 적은 것만)</div><div class="bs238 gs238">${gb.map(n=>`<span title="${GF(n)}"><i style="height:${Math.round(n/gmx*34)+(n?3:0)}px"></i><em>${n?GF(n).replace('kg','k'):0}</em></span>`).join('')}</div>`:''}
  <div class="tiny">${Object.keys(m.ml).filter(s=>m.ml[s]).map(s=>`${SI[s]} ${SN[s]} ${m.ml[s]}회`).join(' · ')}${hourTxt(m.hr)?` · 주로 ${hourTxt(m.hr)}`:''}</div>
  <div class="tiny muted">${m.gn?`⚖ 한 번에 평균 ${GF(m.g/m.gn)} · 합계 ${GF(m.g)}${m.gn<m.c?` (전체 ${m.c}회 중 ${m.gn}회에 적음)`:''} · `:''}${m.qs>m.c?`수량 합계 ${m.qs}개 · `:''}마지막 ${m.last.slice(5).replace('-','월 ')}일</div></div>`}
function panel(){const st=collect(),list=Object.values(st.M).sort((a,b)=>b.c-a.c||(b.last>a.last?1:-1)),q=Q.trim().toLowerCase();
  const rows=list.filter(m=>!q||m.n.toLowerCase().includes(q)).map(m=>{const on=OPEN===m.n;
    return `<div class="r238${on?' on':''}"><button type="button" class="rb238" data-mn238="${esc(m.n)}" aria-expanded="${on}"><b>${esc(m.n)}</b><span class="mu238">${Object.keys(m.ml).filter(s=>m.ml[s]).map(s=>`${SI[s]}${m.ml[s]}`).join(' ')}</span><span class="nu238">주 ${f1(m.c/st.weeks)}회<small> · 총 ${m.c}</small></span></button>${on?detail(m,st):''}</div>`}).join('');
  return `<div class="panel" id="mn238"><div class="ptitle"><h2>🍴 메뉴별 통계</h2><span class="row" style="gap:4px">${[[4,'4주'],[12,'12주'],[0,'전체']].map(([v,t])=>`<button type="button" class="chipbtn" data-mp238="${v}" aria-pressed="${PER===v}">${t}</button>`).join('')}</span></div>
  ${list.length?`<input type="search" class="q238" data-mq238="1" placeholder="🔍 메뉴 찾기 (예: 두유)" value="${esc(Q)}" autocomplete="off" enterkeyhint="search"><div class="l238">${rows||'<div class="tiny muted">그런 메뉴가 없어요</div>'}</div>`:'<div class="tiny muted">끼니 메뉴를 적으면 어떤 메뉴를 얼마나 자주 먹는지 여기 쌓여요.</div>'}</div>`}
function render(){const v=document.querySelector('[data-view="body"]');if(!v||curView()!=='body')return;const h=panel();let el=$('mn238');
  if(!el){const a=$('tr192');if(a)a.insertAdjacentHTML('afterend',h);else{const b=$('bg191')||($('wStats')&&$('wStats').closest('.panel'));if(b)b.insertAdjacentHTML('afterend',h);else return}}
  else if(el.dataset.h!==h){const qi=el.querySelector('[data-mq238]'),keep=qi&&document.activeElement===qi;
    if(keep){const l=el.querySelector('.l238'),nl=new DOMParser().parseFromString(h,'text/html').querySelector('.l238');if(l&&nl)l.replaceWith(nl);else el.outerHTML=h}else el.outerHTML=h}
  el=$('mn238');if(el)el.dataset.h=h}
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{render()}catch(e){console.error(e)}return r}})(renderBody67);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const p=T.closest('[data-mp238]');if(p){e.preventDefault();e.stopPropagation();PER=+p.dataset.mp238;OPEN=null;render();return}
  const r=T.closest('[data-mn238]');if(r){e.preventDefault();e.stopPropagation();OPEN=OPEN===r.dataset.mn238?null:r.dataset.mn238;render();return}},true);
addEventListener('input',e=>{const T=e.target;if(!T||!T.matches||!T.matches('[data-mq238]'))return;e.stopPropagation();Q=T.value;if(!(e.isComposing))render()},true);
addEventListener('compositionend',e=>{const T=e.target;if(T&&T.matches&&T.matches('[data-mq238]')){Q=T.value;render()}},true);
})();
