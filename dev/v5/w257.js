/* ================= v13.204 (w257): Eos 루틴 ⚖ 몸무게 단계 — 적으면 '어제보다 n kg 늘었/줄었어요' 팝업 (사용자 12/17) =================
   huntDo를 감싸 루틴의 ⚖ 몸무게 기록 단계에서 ✓ 할 때 입력값과 직전 기록(`lastW190`, 오늘 이전 가장 최근 날)을 비교.
   직전이 어제가 아니면 '5일 전(12/12)보다'. 기록이 처음이면 안 띄움. 점수·기록 계산은 안 건드림(읽기만). 글자+▲▼ 같이(색약). */
(function(){
function pop(msg,sub,ic){try{
  let el=document.getElementById('wp257');if(el)el.remove();
  el=document.createElement('div');el.id='wp257';el.setAttribute('role','status');
  el.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:99999;max-width:86vw;min-width:220px;padding:16px 20px;border-radius:16px;background:var(--card,#fff);color:var(--text,#222);border:2px solid var(--accent,#6c63ff);box-shadow:0 10px 32px rgba(0,0,0,.28);text-align:center;cursor:pointer';
  el.innerHTML=`<div style="font-size:28px;line-height:1">${ic}</div><div style="font-size:18px;font-weight:800;margin-top:6px">${msg}</div><div style="font-size:12px;line-height:1.5;opacity:.8;margin-top:4px">${sub}</div>`;
  const close=()=>{clearTimeout(el._t);el.remove()};el.onclick=close;el._t=setTimeout(close,8000);
  document.body.appendChild(el)}catch(e){console.error(e)}}
window.weighPop257=function(v,dk){
  const p=window.lastW190&&lastW190(dk);if(!p||!(v>0))return false;
  const d=+(v-p.w).toFixed(1),f=x=>(+x).toFixed(1),y=addDays(dk,-1);
  const when=p.k===y?'어제':fmtD(p.k)+' 기록';
  let sub=`${when} ${f(p.w)}kg → 오늘 ${f(v)}kg`;
  try{const a=weightAvg7(dk),b=weightAvg7(addDays(dk,-1)),wi=window.wkInfo190&&wkInfo190(DAYS[dk]||dayOf(dk));
    const sg=x=>Math.abs(x)<0.05?'같아요':`${f(Math.abs(x))}kg ${x>0?'▲ 늘었어요':'▼ 줄었어요'}`;
    if(a!=null)sub+=`<br>7일 평균 ${f(a)}kg`+(b!=null?` · 어제 평균보다 ${sg(a-b)}`:'');
    if(wi&&wi.t!=null){const wa=wi.a;sub+=`<br>이번 주 목표 평균 ${f(wi.t)}kg 이하`+(wa!=null?` · 지금 주 평균 ${f(wa)}kg (${wa-wi.t<=0.001?'목표 안 ✓':'목표까지 '+f(wa-wi.t)+'kg ▲'})`:'')}}catch(e){console.error(e)}
  if(Math.abs(d)<0.05)pop(`${when}${p.k===y?'와':'과'} 같아요`,sub,'⚖ →');
  else pop(`${when}보다 ${f(Math.abs(d))}kg ${d>0?'늘었어요':'줄었어요'}`,sub,d>0?'⚖ ▲':'⚖ ▼');
  return true};
huntDo=(function(prev){return function(k){
  let v=null,dk=null;
  try{if(k==='done'&&RUN&&RUN.kind==='routine'){const st=RUN.steps[RUN.si];
    if(st&&st.aid==='@weigh'){const x=parseFloat(($('huntW')||{}).value);if(x>=30&&x<=250){v=x;dk=today().date}}}}catch(e){}
  const pw=dk&&window.lastW190?lastW190(dk):null;
  const r=prev.apply(this,arguments);
  if(v!=null&&pw){try{weighPop257(+v.toFixed(1),dk)}catch(e){console.error(e)}}
  return r}})(huntDo);
})();
