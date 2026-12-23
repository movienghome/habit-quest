/* ================= v13.235 (w272): 두 기기가 같은 뽀모도로 타임을 또 적는 것 — 정리(w263)가 아니라 근본에서 막기 (사용자 12/23) =================
   원인(코드로 확인): v13.112 이후 로그 줄(`C.pomo88.log`)은 타임 번호 id(`pCid213`)로 한 줄이지만, 같은 타임이 만드는 오늘 한 일 기록(카드 줄·구슬 줄·같이 기록할 할 일 줄)은
   `applyEntry`가 기록마다 임의 id(`uid()`)를 붙임 → 두 기기가 거의 같은 순간 타이머를 끝내면(둘 다 보이는 채로 켜 둠 · 연결이 막 이어짐) 합칠 때 id가 달라 카드·구슬 줄이 둘씩 남았음
   (타임 수 이중, 5타임째로 밀림). 또 끝 처리를 시작한 기기가 아닌 쪽도 서버 확인만 되면 바로 끝내서 서로 소식을 받기 전에 겹칠 수 있었음.
   고침 ① 뽀모도로 끝 처리 동안 만들어지는 기록의 id를 타임 번호에서 정함(`pe_타임번호_종류_대상`) → 두 기기가 같이 끝내도 합칠 때 같은 줄 하나
        ② 이미 같은 id 기록이 그날에 있으면(다른 기기 것이 먼저 도착) 다시 적용하지 않음(XP·골드·구슬 이중 가산 없음)
        ③ 시작·마지막으로 만진 기기(`PM88.dev`)가 아닌 보이는 기기는 집중 끝 처리를 8초 미룸 — 주인이 끝내면 그 소식이 먼저 와서 건너뜀(w213), 주인이 없으면 8초 뒤 끝냄 */
(function(){
let CTX=null,OWN={id:'',t:0};
const role=e=>String(e.kind||'')+'_'+String(e.aid||e.jar||e.tid||e.name||'').replace(/[^0-9A-Za-z가-힣_-]/g,'').slice(0,24);
{const _a=applyEntry;applyEntry=function(day,e){
  try{if(CTX&&e&&day&&!e.id){
      const r=role(e),n=CTX.cnt[r]=(CTX.cnt[r]||0)+1;
      e.id='pe_'+CTX.id+'_'+r+(n>1?'_'+n:'');
      if((day.entries||[]).some(x=>x&&x.id===e.id)){CTX.skipped=(CTX.skipped||0)+1;return}}   // 다른 기기가 먼저 끝낸 같은 타임 기록 — 다시 적용 안 함
  }catch(x){console.error(x)}
  return _a.apply(this,arguments)}}
{const _c=pComplete88;pComplete88=function(){
  let own=null;
  try{if(PM88&&!PM88.hold&&PM88.phase==='work'){
      const id=pCid213();
      if(PM88.dev&&PM88.dev!==DEV136&&document.visibilityState==='visible'&&pEl88()-PM88.dur<=4000){   // 4초 넘게 늦은 타이머는 w213이 따로 6초 기다림
        if(OWN.id!==id)OWN={id,t:0};if(!OWN.t)OWN.t=Date.now();
        if(Date.now()-OWN.t<8000)return}
      own={id,cnt:{}}}}catch(x){console.error(x)}
  const prev=CTX;if(own)CTX=own;
  try{return _c.apply(this,arguments)}finally{CTX=prev}}}
window.pCtx272=()=>CTX;
})();
