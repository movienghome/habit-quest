/* ================= v13.146 (w232): 🧽 '얼마마다?' 주기 메뉴 정리(사용자 12/13 'A 고') =================
   위: 시작일 칩 · 끝낸 뒤 N일 칩(누르면 바로 적용, 숫자 ± 칸) / 아래: 정해진 날 = 요일·날짜·주 N회 세 갈래(요일 동그라미 → 간격 네모 막대[매주·격주·3주·매달 → 첫째~마지막]) + 정하기.
   며칠 칩은 `끝낸 뒤 N일`(`{f:'d',i:N,after:1}`) — 예전 N일마다(정해진 간격)는 상세 `직접…`에. 시작일은 첫 차례(t.due)로 들어가며 요일·날짜는 시작일 이후 첫 해당 날을 고름. */
(function(){
const MO232=(a,b)=>(+a.slice(0,4)*12+ +a.slice(5,7))-(+b.slice(0,4)*12+ +b.slice(5,7));
const dim232=k=>new Date(+k.slice(0,4),+k.slice(5,7),0).getDate();
function nthOK(c,n,wd){if(dowOf(c)!==wd)return false;const d=+c.slice(8);return n===-1?d+7>dim232(c):Math.ceil(d/7)===n}
function firstOn232(rep,S){
  const i=Math.max(1,+rep.i||1);
  if(rep.f==='d'||rep.f==='y')return S;
  if(rep.f==='x')return addDays(weekStart(S),6);
  if(rep.f==='w'){const wd=(rep.wd&&rep.wd.length)?rep.wd:[dowOf(S)],ws0=weekStart(S);
    for(let s=0;s<=7*i*2+7;s++){const c=addDays(S,s);if(Math.round(diffDays(weekStart(c),ws0)/7)%i===0&&wd.includes(dowOf(c)))return c}return S}
  if(rep.f==='m'){for(let s=0;s<=800;s++){const c=addDays(S,s);if(MO232(c,S)%i)continue;
      if(rep.nth&&rep.nth.length===2){if(nthOK(c,rep.nth[0],rep.nth[1]))return c}
      else{const d=+c.slice(8);if((rep.md||[]).some(m=>m===-1?d===dim232(c):m===d))return c}}return S}
  return S}
const fd232=k=>k?`${+k.slice(5,7)}/${+k.slice(8)}(${WDK[dowOf(k)]})`:'';
const nextMon232=td=>{let c=addDays(td,1);while(dowOf(c)!==1)c=addDays(c,1);return c};
let S=null;
function init232(t,x,y,after){
  const td=midKey68(),r=t.rep||{},due=t.due||null;
  const o={t,x,y,after,td,mode:'wd',wd:[],gap:'매주',nth:1,dd:+(due||td).slice(8),last:false,mm:1,n:2,an:10,start:due&&due>=td?due:td,touched:false};
  if(r.f==='w'){o.wd=(r.wd||[]).slice();o.gap=r.i===2?'격주':r.i===3?'3주':'매주'}
  else if(r.f==='m'&&r.nth&&r.nth.length===2){o.wd=[r.nth[1]];o.gap='매달';o.nth=r.nth[0]}
  else if(r.f==='m'||r.f==='y'){o.mode='md';const m=(r.md||[])[0];if(m===-1)o.last=true;else if(m)o.dd=m;o.mm=r.f==='y'?'y':(+r.i||1)}
  else if(r.f==='x'){o.mode='n';o.n=+r.n||2}
  if(r.f==='d'&&r.after)o.an=+r.i||10;
  S=o;return o}
function repOf232(){const o=S;
  if(o.mode==='wd'){if(!o.wd.length)return null;const i=o.gap==='격주'?2:o.gap==='3주'?3:1;
    if(o.gap==='매달')return o.wd.length===1?{f:'m',i:1,nth:[o.nth,o.wd[0]]}:null;return {f:'w',i,wd:o.wd.slice()}}
  if(o.mode==='md'){if(o.mm==='y')return {f:'y',i:1};return {f:'m',i:o.mm,md:[o.last?-1:o.dd]}}
  return {f:'x',n:o.n}}
const effStart=()=>S.touched?S.start:(S.start<S.td?S.td:S.start);
function lab232(r){if(r.f==='m'&&r.nth&&r.nth.length===2)return `매월 ${({1:'첫째',2:'둘째',3:'셋째',4:'넷째',[-1]:'마지막'})[r.nth[0]]||r.nth[0]+'째'} ${WDK[r.nth[1]]}요일`;return repLabel(r)}
function sumTxt(r){return r?`${lab232(r)} · ${fd232(firstOn232(r,effStart()))}부터`:'요일을 골라요'}
function chip(a,l,on,c){return `<button type="button" class="chipbtn${c?' '+c:''}" data-m232="${a}" aria-pressed="${!!on}">${l}</button>`}
function build(){const o=S,td=o.td,mon=nextMon232(td);
  const st=[[td,'오늘'],[addDays(td,1),'내일'],[mon,'다음 월요일']];const isPre=st.some(([k])=>k===o.start);
  const startRow=st.map(([k,l])=>chip('st:'+k,l,o.start===k)).join('')+chip('stpick',isPre?'📅 날짜':'📅 '+fd232(o.start),!isPre)+`<input type="date" id="d232" class="d232" value="${o.start}" min="${td}" tabindex="-1" aria-hidden="true">`;
  const after=[1,3,7,14,15,21,30].map(n=>chip('af:'+n,n===1?'매일':n+'일',false)).join('')+`<span class="st232"><button type="button" data-m232="an-" aria-label="하루 줄이기">−</button><b>${o.an}</b><button type="button" data-m232="an+" aria-label="하루 늘리기">＋</button></span>`+chip('afN','적용',false,'ap232');
  const seg=[['wd','요일'],['md','날짜'],['n','주 N회']].map(([k,l])=>`<button type="button" data-m232="mode:${k}" class="${o.mode===k?'on':''}">${l}</button>`).join('');
  let body='';
  if(o.mode==='wd'){
    const eq=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
    body=`<div class="qk232">${chip('wset:1,2,3,4,5','평일',eq(o.wd,[1,2,3,4,5]))}${chip('wset:6,0','주말',eq(o.wd,[6,0]))}</div>
      <div class="lb232">요일 <small>여러 개 가능</small></div><div class="wd232">${[1,2,3,4,5,6,0].map(d=>chip('wd:'+d,WDK[d],o.wd.includes(d))).join('')}</div>`;
    if(o.wd.length){const one=o.wd.length===1,gs=['매주','격주','3주','매달'];
      body+=`<div class="gap232"><div class="lb232" style="padding:0 0 5px">간격 <small>하나만</small></div><div class="sq232">${gs.map(g=>`<button type="button" data-m232="gap:${g}" class="${o.gap===g?'on':''}"${g==='매달'&&!one?' disabled':''}>${g}</button>`).join('')}</div>`+
      (o.gap==='매달'&&one?`<div class="sq232 nth232">${[[1,'첫째'],[2,'둘째'],[3,'셋째'],[4,'넷째'],[-1,'마지막']].map(([n,l])=>`<button type="button" data-m232="nth:${n}" class="${o.nth===n?'on':''}">${l}</button>`).join('')}</div>`:'')+
      (!one?'<div class="tiny muted" style="padding-top:4px">요일을 둘 이상 고르면 매달은 꺼져요</div>':'')+`</div>`}
  }else if(o.mode==='md'){
    body=`<div class="qk232"><span class="st232"><button type="button" data-m232="dd-" aria-label="하루 줄이기">−</button><b>${o.last?'말일':o.dd}</b><button type="button" data-m232="dd+" aria-label="하루 늘리기">＋</button></span>${chip('last','말일',o.last)}</div>
      <div class="gap232"><div class="lb232" style="padding:0 0 5px">간격</div><div class="sq232">${[[1,'매월'],[2,'2개월'],[3,'3개월'],['y','매년']].map(([k,l])=>`<button type="button" data-m232="mm:${k}" class="${o.mm===k?'on':''}">${l}</button>`).join('')}</div></div>`;
  }else body=`<div class="qk232">${[1,2,3,4,5].map(n=>chip('n:'+n,'주 '+n+'회',o.n===n)).join('')}</div>`;
  const r=repOf232();
  return `<div class="c232"><div class="lb232">시작일 <small>— 이 날부터 적용</small></div><div class="qk232">${startRow}</div><hr>
    <div class="lb232">끝낸 날부터 세기 <small>— 누르면 바로 적용</small></div><div class="qk232">${after}</div><hr>
    <div class="lb232">정해진 날에 <small>— 요일 · 날짜 · 횟수</small></div><div class="seg232">${seg}</div>${body}
    <div class="sm232">${r?'→ <b>'+esc(sumTxt(r))+'</b>':'<span class="muted">→ 요일을 누르면 간격이 떠요</span>'}</div>
    <button type="button" class="btn go232" data-m232="go"${r?'':' disabled'}>정하기</button>
    <button type="button" class="more232" data-m232="detail">✎ 상세에서 더 정하기</button></div>`}
function draw(){const o=S,t=o.t;menu61(o.x,o.y,`↻ '${esc(t.title.length>16?t.title.slice(0,16)+'…':t.title)}' 얼마마다?`,[{html:build(),f:()=>{}}]);const m=$('m61');if(m)m.classList.add('mc232')}
function apply(rep,wantDue){const o=S,t=o.t,after=o.after;closeMenu61();S=null;
  const due=wantDue?(o.touched||rep.f!=='d'?firstOn232(rep,o.touched?o.start:(o.start<o.td?o.td:o.start)):null):null;
  after(rep.f==='d'&&rep.i===1&&!rep.after?1:rep);
  if(due&&t.due!==due){t.due=due;saveTask(t);render()}}
function cycleMenu232(t,x,y,after){init232(t,x,y,after);draw()}
window.cycleMenu77=cycleMenu232;cycleMenu77=cycleMenu232;
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-m232]');if(!b||!S)return;const m=$('m61');if(!m||!m.contains(b))return;
  e.preventDefault();e.stopPropagation();const k=b.dataset.m232,o=S;if(b.disabled)return;
  const [a,v]=k.split(/:(.*)/);
  if(a==='st'){o.start=v;o.touched=true;draw();return}
  if(a==='stpick'){const i=$('d232');if(i){try{i.showPicker()}catch(_){i.focus();i.click()}}return}
  if(a==='af'){apply(+v===1?{f:'d',i:1}:{f:'d',i:+v,after:1},1);return}
  if(a==='afN'){apply({f:'d',i:o.an,after:1},1);return}
  if(a==='an-'||a==='an+'){o.an=Math.min(99,Math.max(1,o.an+(a==='an+'?1:-1)));draw();return}
  if(a==='mode'){o.mode=v;draw();return}
  if(a==='wset'){const s=v.split(',').map(Number);const same=s.length===o.wd.length&&s.every(d=>o.wd.includes(d));o.wd=same?[]:s;if(o.gap==='매달'&&o.wd.length!==1)o.gap='매주';draw();return}
  if(a==='wd'){const d=+v,i=o.wd.indexOf(d);if(i>=0)o.wd.splice(i,1);else o.wd.push(d);if(o.gap==='매달'&&o.wd.length!==1)o.gap='매주';draw();return}
  if(a==='gap'){o.gap=v;draw();return}
  if(a==='nth'){o.nth=+v;draw();return}
  if(a==='dd-'||a==='dd+'){o.last=false;o.dd=((o.dd-1+(a==='dd+'?1:-1)+31)%31)+1;draw();return}
  if(a==='last'){o.last=!o.last;draw();return}
  if(a==='mm'){o.mm=v==='y'?'y':+v;draw();return}
  if(a==='n'){o.n=+v;draw();return}
  if(a==='go'){const r=repOf232();if(r)apply(r,1);return}
  if(a==='detail'){const t=o.t;closeMenu61();S=null;detail106(t);return}
},true);
document.addEventListener('change',e=>{const i=e.target;if(!S||!i||i.id!=='d232')return;e.stopPropagation();const v=i.value;if(/^\d{4}-\d\d-\d\d$/.test(v||'')){S.start=v<S.td?S.td:v;S.touched=true;draw()}},true);
window.firstOn232=firstOn232;
})();
