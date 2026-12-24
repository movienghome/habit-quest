/* ================= v13.248 (w280): 🌙 음력 날짜 계산 + 🎂 기념일(생일 등) — 음력 매년 반복 =================
   맨 끝 모듈(w278 뒤, route();boot(); 앞). 사용자 12/25: "음력 날짜 계산과 기념일 입력(생일 등)… 음력 날짜로 반복, 음력 생일을 세는 부모님을 위해" · 카드는 A안(🎂 기념일 칩).
   · 음력 표: 1900~2049 음력 해(양력 1900-01-31 ~ 2050-02쯤)를 앱 안에 가진 작은 표(해마다 5글자 = 12·13개 달 길이 비트 + 윤달 위치). 인터넷 없이 계산. `s2l280(날짜)`(양→음)·`l2s280(해,월,일,윤달)`(음→양).
   · 기념일 = 할 일 하나에 `t.ann=1` + 규칙 `t.ar280={mode:'solar'|'lunar',m,d,leap,lp,by,once}`. `t.rep`는 비워 둠(다른 반복 코드가 안 건드리게). `t.due`=다음 차례(날이 지나면 `annRoll280`이 다음으로).
   · `openTasks`에서 빠짐(목록·홈·개수에 안 뜸). 캘린더는 `marksOn` 감쌈으로 🎂 칩(규칙으로 모든 해 표시), 홈은 `buildAlerts` 감쌈(7일 안 기념일 한 줄).
   · 윤달: 윤달에 태어났으면 `leap`+`lp`(0=늘 평달에 · 1=그 해에 윤달이 있으면 윤달에) · 30일이 없는 달은 29일 · 해당 달이 없는 일은 없음. */
(function(){
const TB='16d28075200ea50164a5064b00a9b015564056a00b59017522075201b2560b2500a4b0129b50aad0056a00b6920ba901b5270d9200d2501a4d50956002b5015ad406d400da901d9220e9200d266052700a57012b650ada006d400ea9307490169370a930052b00a5b6096d00b6a01b5440ba400b4901a9320a950152b7052d00aad0156a50db200da401d4930d4a01a9580a960055600ab560ad5006d200ea540ea500e4a00c9630a9b015567056a00b590175250752007250164b40a4b012ab802ad0056b00b6960da900d9201b2540d2501a4da0a56002b6015ad606d400da901d9250e9200d2600a5630a57012b680b5a006d400ec95074900693015274052b00a5b0155a2036a01b5570ba400b4901a9350a950052d00a5d30aad015aa905d200da501d4a50d4a00a950152d4055600ab5015aa206d200ea560ea500e4a00c9650c9b0055a00ad530b6901752b075200b250164b60a4b004ab0055b5056d00b6901b5220d9201d2570d2500a4d014ad502b6005b50',Y0=1900,YN=TB.length/5;
const DAY=86400000,num=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/DAY),EP=num(1900,1,31);
const key=n=>{const d=new Date(n*DAY);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
const kn=k=>{const p=String(k).split('-').map(Number);return num(p[0],p[1],p[2])};
const YI=[];let acc=EP;
for(let i=0;i<YN;i++){const v=parseInt(TB.substr(i*5,5),16),leap=v&15,bits=v>>4,ms=[];let len=0;
  for(let j=0,n=leap?13:12;j<n;j++)ms.push({m:(!leap||j<leap)?j+1:j,leap:!!(leap&&j===leap),len:(bits>>j&1)?30:29});
  ms.forEach(x=>len+=x.len);YI.push({y:Y0+i,ny:acc,ms,len,leap});acc+=len}
const LAST=acc-1;   // 표의 마지막 양력 날(일수)
function s2l280(k){const n=kn(k);if(n<EP||n>LAST)return null;
  let lo=0,hi=YN-1;while(lo<hi){const mid=(lo+hi+1)>>1;if(YI[mid].ny<=n)lo=mid;else hi=mid-1}
  const Y=YI[lo];let r=n-Y.ny;for(const x of Y.ms){if(r<x.len)return {y:Y.y,m:x.m,d:r+1,leap:x.leap,len:x.len};r-=x.len}return null}
function monthsOf(y){return YI[y-Y0]||null}
function l2n(y,m,d,leap){const Y=monthsOf(y);if(!Y)return null;let off=0;
  for(const x of Y.ms){if(x.m===m&&x.leap===!!leap){if(d<1||d>x.len)return null;return Y.ny+off+d-1}off+=x.len}return null}
function l2s280(y,m,d,leap){const n=l2n(y,m,d,leap);return n==null?null:key(n)}
// 규칙 ar의 음력 y해 날짜(일수). 윤달 규칙은 lp=1이고 그 해 그 윤달이 있을 때만 윤달, 아니면 평달. 30일이 없는 달은 마지막 날.
function occL(ar,y){const Y=monthsOf(y);if(!Y)return null;let x=null;
  if(ar.leap&&ar.lp===1)x=Y.ms.find(z=>z.m===ar.m&&z.leap);
  if(!x)x=Y.ms.find(z=>z.m===ar.m&&!z.leap);if(!x)return null;
  return l2n(y,x.m,Math.min(ar.d,x.len),x.leap)}
function occS(ar,y){const dm=new Date(Date.UTC(y,ar.m,0)).getUTCDate();return num(y,ar.m,Math.min(ar.d,dm))}
function annNextN(t,fromN){const ar=t.ar280;if(!ar)return null;
  if(ar.once)return t.due?kn(t.due):null;
  if(ar.mode==='lunar'){const f=s2l280(key(fromN));let y=f?f.y-1:Y0;if(y<Y0)y=Y0;
    for(let i=0;i<4&&y+i<Y0+YN;i++){const n=occL(ar,y+i);if(n!=null&&n>=fromN&&(!ar.by||y+i>=ar.by))return n}return null}
  const y=new Date(fromN*DAY).getUTCFullYear();
  for(let i=0;i<9;i++){const n=occS(ar,y+i);if(n>=fromN&&(!ar.by||y+i>=ar.by))return n}return null}
function annNext280(t,from){const n=annNextN(t,kn(from));return n==null?null:key(n)}
function annOcc280(t,k){const ar=t.ar280;if(!ar)return false;
  if(ar.once)return t.due===k;
  const n=kn(k);
  if(ar.mode==='lunar'){const l=s2l280(k);if(!l)return false;if(ar.by&&l.y<ar.by)return false;return occL(ar,l.y)===n}
  const y=+k.slice(0,4);if(ar.by&&y<ar.by)return false;return occS(ar,y)===n}
function annAge280(t,k){const ar=t.ar280;if(!ar||!ar.by)return 0;
  const y=ar.mode==='lunar'?((s2l280(k)||{}).y||0):+k.slice(0,4);const a=y-ar.by;return a>0?a:0}
function annKind(t){return t.ai==='💍'?'💍':'🎂'}
function annAgeTxt(t,k){const a=annAge280(t,k);return a?(annKind(t)==='💍'?a+'주년':'만 '+a+'세'):''}
function lunTxt(ar){return (ar.leap?'윤':'')+ar.m+'/'+ar.d}
function fmt280(k){const p=k.split('-').map(Number);return p[0]+'년 '+p[1]+'월 '+p[2]+'일('+WDK[dowOf(k)]+')'}
function dd280(k,td){const n=diffDays(k,td);return n===0?'오늘':n===1?'내일':n>0?n+'일 뒤':Math.abs(n)+'일 지남'}
function today(){return typeof midKey68==='function'?midKey68():dateKey()}
function setDue(t){const n=annNext280(t,today());if(n)t.due=n;else if(!t.due)t.due=today();return t}
function annList(){return Object.values(TASKS).filter(t=>t&&t.ann&&t.ar280&&t.status===0)}
// 날이 지나면 다음 차례로(서버 확인 뒤에만)
let ROLLED='';
function annRoll280(force){try{const td=today();if(!force&&ROLLED===td)return;if(typeof tOK64==='function'&&!tOK64())return;
  annList().forEach(t=>{if(t.ar280.once)return;if(!t.due||t.due<td){const n=annNext280(t,td);if(n&&n!==t.due){t.due=n;saveTask(t)}}});ROLLED=td}catch(e){console.error(e)}}
// ---- 목록·개수에서 빼기 / 캘린더 칩 / 홈 한 줄 ----
openTasks=(function(prev){return function(){return prev.apply(this,arguments).filter(t=>!t.ann)}})(openTasks);
marksOn=(function(prev){return function(k){const a=prev.apply(this,arguments);const out=[];
  try{annList().forEach(t=>{if(!annOcc280(t,k))return;const ag=annAgeTxt(t,k);
    out.push(`<div class="cchip ann280" role="button" tabindex="0" data-ann280="${t.id}" title="${esc(annKind(t)+' '+t.title+(t.ar280.mode==='lunar'?' · 음력 '+lunTxt(t.ar280):'')+(ag?' · '+ag:''))}">${annKind(t)} ${esc(t.title)}${ag?' <small>'+esc(ag)+'</small>':''}</div>`)})}catch(e){console.error(e)}
  return out.concat(a)}})(marksOn);
buildAlerts=(function(prev){return function(){const a=prev.apply(this,arguments);try{const td=today(),L=[];
  annList().forEach(t=>{const n=annNext280(t,td);if(!n)return;const d=diffDays(n,td);if(d<0||d>7)return;L.push({t,n,d})});
  if(L.length){L.sort((x,y)=>x.d-y.d);const txt=L.slice(0,3).map(x=>(x.d===0?'오늘 ':x.d===1?'내일 ':x.d+'일 뒤 ')+x.t.title+(x.t.ar280.mode==='lunar'?' (음력 '+lunTxt(x.t.ar280)+')':'')+(annAgeTxt(x.t,x.n)?' '+annAgeTxt(x.t,x.n):'')).join(' · ')+(L.length>3?' 외 '+(L.length-3)+'개':'');
    return [['ann280',annKind(L[0].t),txt]].concat(a)}}catch(e){console.error(e)}return a}})(buildAlerts);
render=(function(prev){return function(){annRoll280();return prev.apply(this,arguments)}})(render);
// ---- 할 일 상세: 🎂 기념일 칩 + 날짜 패널 ----
if(typeof CH79D!=='undefined'&&CH79D.indexOf('ann280')<0)CH79D.push('ann280');
function ensure(t){if(t.ar280)return t.ar280;const k=t.due||today(),p=k.split('-').map(Number);return t.ar280={mode:'solar',m:p[1],d:p[2],leap:0,lp:0,by:0,once:0}}
function turnOn(t){const ar=ensure(t);if(t.rep&&t.rep.f){t.rep=null}t.ann=1;t.ai=t.ai||'🎂';setDue(t);return t}
function turnOff(t){delete t.ann;delete t.ar280;delete t.ai}
function selOpts(a,b,v,sfx){let h='';for(let i=a;i<=b;i++)h+='<option value="'+i+'"'+(+v===i?' selected':'')+'>'+i+sfx+'</option>';return h}
function panel(t){const ar=ensure(t),td=today(),lun=ar.mode==='lunar',nx=annNext280(t,td),L=[];
  if(nx){const l=s2l280(nx);
    if(lun)L.push('음력 <b>'+(ar.leap?'윤':'')+ar.m+'월 '+ar.d+'일</b> → 다음 양력 <b>'+esc(fmt280(nx))+'</b> · '+dd280(nx,td));
    else L.push('양력 <b>'+ar.m+'월 '+ar.d+'일</b> → 음력 <b>'+(l?(l.leap?'윤':'')+l.m+'월 '+l.d+'일':'?')+'</b> · 다음 '+esc(fmt280(nx))+' · '+dd280(nx,td));
    const ag=annAgeTxt(t,nx);if(ag)L.push('그날이 되면 <b>'+esc(ag)+'</b>')}
  else L.push(lun?'이 음력 날짜의 양력을 찾지 못했어요(1900~2049년 표 밖이거나 없는 달).':'날짜를 확인해 주세요.');
  if(lun&&ar.d===30)L.push('<span class="muted">30일이 없는 달은 29일에 표시해요.</span>');
  if(lun&&ar.leap)L.push('<span class="muted">윤달에 태어났어요 — 해마다 지내는 달을 아래에서 골라요.</span>');
  const sg=(g,k,on,l)=>'<button type="button" class="chipbtn" data-a280k="'+g+':'+k+'" aria-pressed="'+!!on+'">'+l+'</button>';
  return '<div class="a280">'
    +'<div class="row a2r">'+sg('ic','🎂',annKind(t)==='🎂','🎂 생일')+sg('ic','💍',annKind(t)==='💍','💍 기념일')+'<span class="tiny muted">끝내기·점수 없이 달력·홈에 알려요</span></div>'
    +'<div class="row a2r"><span class="small muted">날짜 기준</span>'+sg('mode','solar',!lun,'양력')+sg('mode','lunar',lun,'🌙 음력')+'</div>'
    +'<div class="row a2r a2in"><b>'+(lun?'음력':'양력')+'</b><select data-a280i="m" aria-label="월">'+selOpts(1,12,ar.m,'월')+'</select><select data-a280i="d" aria-label="일">'+selOpts(1,lun?30:31,ar.d,'일')+'</select>'
      +(lun?'<label class="row tiny" style="gap:4px"><input type="checkbox" data-a280i="leap" '+(ar.leap?'checked':'')+' style="width:auto"> 윤달</label>':'')
      +'<label class="tiny muted a2by">태어난 해(선택) <input type="number" inputmode="numeric" data-a280i="by" value="'+(ar.by||'')+'" placeholder="'+(lun?'음력 ':'')+'1962" min="1800" max="2100"></label></div>'
    +(lun&&ar.leap?'<div class="row a2r">'+sg('lp','0',!ar.lp,'해마다 평달에')+sg('lp','1',!!ar.lp,'윤달 있는 해엔 윤달에')+'</div>':'')
    +'<div class="row a2r">'+sg('once','0',!ar.once,'🔁 매년')+sg('once','1',!!ar.once,'한 번만')+'</div>'
    +'<div class="a2res tiny">'+L.join('<br>')+'</div></div>'}
function chipHtml(t){const on=!!t.ann;return '<button type="button" class="tch '+(on?'':'off')+'" data-k79="ann280" data-a280="tog" aria-pressed="'+on+'" title="끝내기·점수 없는 생일·기념일로 만들어요(음력 매년 반복 가능)">🎂 기념일</button>'}
drawTaskSheet=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const sc=$('sheetC'),t=TASKS[(sheetCtx||{}).task];if(sc&&t&&$('tsTitle')){
    const ch=sc.querySelector('.tchips');if(ch&&!ch.querySelector('[data-a280]')){const mb=ch.querySelector('.more79');ch.insertAdjacentHTML('beforeend',chipHtml(t));const e=ch.querySelector('[data-a280]');if(mb)mb.before(e);
      const dv=ch.querySelector('.div79');if(t.ann&&dv)dv.before(e)}
    const w=sc.querySelector('.tpanel[data-p="when"]');
    if(t.ann&&w&&!w.querySelector('.a280')){[...w.children].forEach(c=>{if(!c.classList.contains('tph'))c.classList.add('h280')});const tph=w.querySelector('.tph');if(tph)tph.insertAdjacentHTML('afterend',panel(t));else w.insertAdjacentHTML('afterbegin',panel(t))}
    try{if(typeof vis79==='function')vis79(sc,t)}catch(_){}}}catch(e){console.error(e)}return r}})(drawTaskSheet);
function redraw(t){const sc=$('sheetC'),y=sc?sc.scrollTop:0;saveTask(t);const d=$('tsDue');if(d)d.value=t.due||'';drawTaskSheet();if($('sheetC'))$('sheetC').scrollTop=y;try{render()}catch(e){}}
function onceFix(t,ar){const n=annNext280(Object.assign({},t,{ar280:Object.assign({},ar,{once:0})}),today());if(n)t.due=n}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;const b=T.closest('#sheetC [data-a280],#sheetC [data-a280k]');if(!b)return;
  const t=TASKS[(sheetCtx||{}).task];if(!t)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();try{tsRead()}catch(_){}
  if(b.dataset.a280==='tog'){if(t.ann){turnOff(t);toast('기념일을 풀었어요 — 다시 보통 할 일이에요')}else{const had=t.rep&&t.rep.f;turnOn(t);ui.tsPanel='when';toast('🎂 기념일로 바꿨어요'+(had?' (반복은 기념일 반복으로 바꿨어요)':'')+' — 목록·홈 오늘에선 빠지고 캘린더에 떠요')}redraw(t);return}
  const [g,v]=b.dataset.a280k.split(':'),ar=ensure(t);
  if(g==='ic')t.ai=v;
  else if(g==='mode'&&v!==ar.mode){const nx=t.due||today();
    if(v==='lunar'){const l=s2l280(nx);if(!l){toast('음력 표(1900~2049년) 밖이에요');return}ar.mode='lunar';ar.m=l.m;ar.d=l.d;ar.leap=l.leap?1:0}
    else{ar.mode='solar';ar.m=+nx.slice(5,7);ar.d=+nx.slice(8);ar.leap=0}}
  else if(g==='lp')ar.lp=+v;
  else if(g==='once'){ar.once=+v;if(ar.once)onceFix(t,ar)}
  if(g!=='once'||!ar.once)setDue(t);redraw(t)},true);
addEventListener('change',e=>{const i=e.target;if(!i||!i.dataset||i.dataset.a280i==null||!i.closest||!i.closest('#sheetC .a280'))return;
  const t=TASKS[(sheetCtx||{}).task];if(!t)return;e.stopPropagation();e.stopImmediatePropagation();try{tsRead()}catch(_){}
  const ar=ensure(t),f=i.dataset.a280i;
  if(f==='by'){const v=parseInt(i.value,10);ar.by=v>=1800&&v<=2100?v:0}
  else if(f==='leap'){ar.leap=i.checked?1:0;if(!ar.leap)ar.lp=0}
  else{ar[f]=+i.value}
  if(ar.mode==='lunar'&&ar.d>30)ar.d=30;
  if(ar.once)onceFix(t,ar);else setDue(t);
  redraw(t)},true);
addEventListener('keydown',e=>{const i=e.target;if(i&&i.dataset&&i.dataset.a280i==='by'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();i.blur()}},true);
addEventListener('click',e=>{const c=e.target&&e.target.closest&&e.target.closest('[data-ann280]');if(!c)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openTaskSheet(c.dataset.ann280)},true);
addEventListener('keydown',e=>{const c=e.target&&e.target.closest&&e.target.closest('[data-ann280]');if(!c||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();e.stopPropagation();openTaskSheet(c.dataset.ann280)},true);
window.lun280={s2l:s2l280,l2s:l2s280,next:annNext280,occ:annOcc280,roll:annRoll280,range:[key(EP),key(LAST)]};
})();
