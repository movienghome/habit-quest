/* ================= v13.132 (w225): 끝낸 ✓ 블록 아래를 끌어 '언제부터 언제까지' 조정 =================
   끝낸 블록(.blk.done.d77)에 길이 손잡이 .rz를 붙임(드래그 종류 dresize225). 길이 = 기록 e.cdur205(분, 5분 단위, 없으면 할 일 길이).
   시작 시각 e.ct105·뽀모도로 블록(pm205)·점수·기록 시각은 그대로. 루틴(t.rid)·합성 뽀모도로 블록(기록 없음)은 손잡이 없음. */
(function(){
const STEP=5;
const rng=(s,d)=>hm(s)+'–'+hm(s+d);
function durOf(t,e){return (e&&e.cdur205)||t.dur||30}
function decorate(){
  const pane=$('calPane');if(!pane||!calShown())return;
  pane.querySelectorAll('.blk.done.d77[data-ctask]').forEach(b=>{
    const tid=b.dataset.ctask,t=TASKS[tid],col=b.closest('.tgcol[data-drop^="col:"]');if(!t||!col||t.rid)return;
    const k=col.dataset.drop.slice(4),e=entOf105(k,tid);if(!e||e.kind==='routine')return;
    const s=toMin(ctOf105(t,e)||''),d=durOf(t,e);if(isNaN(s))return;
    if(!b.querySelector('.bm'))b.insertAdjacentHTML('beforeend',`<span class="bm">${rng(s,d)}</span>`);
    if(!b.querySelector('.rz'))b.insertAdjacentHTML('beforeend',`<span class="rz" data-drag="dresize225:${tid}" data-dragmode="now" aria-label="끝낸 시간 길이 바꾸기"></span>`);
    b.dataset.k225=k})}
{const _f=calAfter77;calAfter77=function(){const r=_f.apply(this,arguments);try{decorate()}catch(e){console.error(e)}return r}}
dndStart=(function(prev){return function(e){
  if(DND.src&&DND.src.startsWith('dresize225:')){
    const tid=DND.src.slice(11),b=DND.el&&DND.el.closest('.blk.done'),k=b&&b.dataset.k225,t=TASKS[tid],en=k&&entOf105(k,tid);
    if(!b||!t||!en){dndAbort();return}
    DND.kind='dresize225';DND.id=tid;DND.pending=false;DND.on=true;lpFired=true;clearTimeout(lpTimer);
    DND.k225=k;DND.b225=b;DND.s225=toMin(ctOf105(t,en));DND.d225=durOf(t,en);DND.n225=DND.d225;DND.sy=e.clientY;
    document.body.classList.add('dragging','rs134');buzz(8);return}
  return prev.apply(this,arguments)}})(dndStart);
dndMove=(function(prev){return function(x,y,fs){
  if(DND.kind==='dresize225'&&DND.on){DND.lastX=x;DND.lastY=y;
    const mx=Math.max(STEP,1440-DND.s225);
    const raw=Math.min(mx,Math.max(STEP,DND.d225+(y-DND.sy)/PXM)),nd=Math.min(mx,Math.max(STEP,Math.round(raw/STEP)*STEP));DND.n225=nd;
    const b=DND.b225;if(b)rzSet(b,Math.max(14,yOf(DND.s225+raw)-yOf(DND.s225)-2),rng(DND.s225,nd)+' · '+durTxt(nd))
    return}
  return prev.apply(this,arguments)}})(dndMove);
dndEnd=(function(prev){return function(x,y){
  if(DND.kind==='dresize225'){
    const k=DND.k225,id=DND.id,nd=DND.n225,d0=DND.d225,s=DND.s225;
    document.body.classList.remove('dragging','rs134');DND.on=false;DND.kind=null;DND.b225=null;rzDone(DND.n225?Math.max(14,yOf(DND.s225+DND.n225)-yOf(DND.s225)-2):null);
    setTimeout(()=>{lpFired=false},50);
    const t=TASKS[id],e=entOf105(k,id);
    if(t&&e&&nd&&nd!==d0){const n=clone(e);n.cdur205=nd;if(n.pe205)n.pe205=hm(s+nd);replaceEntry(k,e,n);ui.calKeepScroll=true;render();toast(`✓ ${t.title} · ${rng(s,nd)} (${durTxt(nd)})`)}
    else{try{render()}catch(_){}}
    return}
  return prev.apply(this,arguments)}})(dndEnd);
window.durOf225=durOf;
})();
