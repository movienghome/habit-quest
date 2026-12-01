/* v13.40 (w158): 스킨·홈 배치가 저절로 원래대로 돌아가던 것 막기 (사용자 12/1 "자꾸 되돌아가고 기기 간 동기화가 의심스러워")
   재현으로 확인한 원인 둘 (dev/CHANGELOG v13.40):
   ① 버전 차이 — normConfig가 모르는 값(새 스킨 id·새 홈 칸·새 ui 키)을 기본값으로 바꾸는데, 그 결과가 '내가 바꾼 것'으로 간주돼
      아무 저장에나 실려 서버를 덮음(옛 빌드 기기 하나가 새 스킨을 forest로 되돌리면 모든 기기가 따라감).
   ② 한도·캐시 — 저장이 막혀 있는 동안 새로고침하면 화면이 서버 캐시의 옛 설정으로 바뀌고, 바꾼 값은 hq-pend에만 남아
      서버 확인(TSRV64) 전엔 되살리지 않으며, 그 사이 보관본이 통째로 다시 쓰여 사라짐(v5z.js — 오늘은 안 고침, HANDOFF 참고).
   → 여기서는 v5z.js·backend.js(읽기·쓰기·구독·재시도)를 건드리지 않고 normConfig·save **바깥**에서만 막음:
   (1) 모르는 스킨·홈 칸·ui 키는 지움 없이 그대로 둠(앞으로 올 버전과의 차이도 막음).
   (2) 서버에 스킨 사본 `C.prefs158={at,skin}`을 둠(최상위 키라 옛 빌드도 그대로 둠). 옛 빌드가 모르는 새 스킨을 forest로 덮었으면 되돌림.
   (3) 사용자가 스킨·홈 배치를 직접 바꾸면 이 기기에 시각과 함께 기억(`hq-uipref158`). 서버(또는 캐시)의 `prefs158.at`이 그보다 오래됐으면
       화면에서 기기 기억이 이김 → 서버가 따라잡거나(같은·더 새 시각) 다른 기기가 더 나중에 골랐으면 기억을 비움(마지막에 고른 쪽이 이김).
   저장은 `save('config')`를 불러 올릴 뿐(한 번 열 때 한 번만) — 재시도·백오프는 그대로 v5z.js가 함. */
var PK158='hq-uipref158'+(location.pathname.includes('/beta/')?'-b':'');
var OLDSKINS158=['forest','mint','sand','sunset','rose','lavender','ink','blue'];   // v13.37까지 알던 스킨 — 이 밖의 id는 옛 빌드가 forest로 바꿔 씀
var LK158=null,GEST158=0,FIX158=false,DONE158=false;
function lpRead158(){try{const x=JSON.parse(localStorage.getItem(PK158));return x&&typeof x==='object'&&+x.at>0?x:null}catch(e){return null}}
function lpWrite158(x){try{if(x)localStorage.setItem(PK158,JSON.stringify(x));else localStorage.removeItem(PK158)}catch(e){console.error(e)}}
function ent158(x){const a=x&&x._na?x._na:x;return Array.isArray(a)&&a[0]?a:null}
function item158(a){return [a[0],a[1]?1:0,a[2]==='R'?'R':'L']}
// 기준 목록 b 뒤에 a의 칸을 끼움: 이미 있는 칸은 그대로, 없는 칸은 a에서의 앞 칸 바로 뒤에
function hmFill158(base,from,skip){const have=new Set(base.map(h=>h&&h[0]));let prev=null;
  (from||[]).forEach(x=>{const a=ent158(x);if(!a)return;if(have.has(a[0])){prev=a[0];return}
    if(skip&&skip(a[0]))return;const i=prev?base.findIndex(h=>h&&h[0]===prev):-1;base.splice(i+1,0,item158(a));have.add(a[0]);prev=a[0]});return base}
{const _nc=normConfig;normConfig=function(raw){
  const c=_nc.apply(this,arguments);
  try{if(c&&c.ui&&typeof c.ui==='object'){
    const u=raw&&raw.ui&&typeof raw.ui==='object'?raw.ui:null,pr=raw&&raw.prefs158&&typeof raw.prefs158==='object'?raw.prefs158:null;
    if(u){
      // (1) 모르는 값 지키기 — 이 빌드가 모르는 스킨 id·홈 칸·ui 키를 기본값으로 바꾸거나 지우지 않음
      if(typeof u.skin==='string'&&u.skin&&!SKINS.some(x=>x[0]===u.skin))c.ui.skin=u.skin;
      Object.keys(u).forEach(k=>{if(!(k in c.ui)&&u[k]!=null)c.ui[k]=clone(u[k])});
      if(Array.isArray(u.home)&&Array.isArray(c.ui.home))hmFill158(c.ui.home,u.home,id=>id==='week'/* 옛 칸(strip126이 일부러 뺌) */);
    }
    // (2) 옛 빌드가 모르는 새 스킨을 forest로 덮어쓴 것 되돌림(서버에 남은 사본이 새 스킨이고 ui.skin이 기본값일 때만)
    if(pr&&typeof pr.skin==='string'&&SKINS.some(x=>x[0]===pr.skin)&&!OLDSKINS158.includes(pr.skin)&&c.ui.skin==='forest'){c.ui.skin=pr.skin;FIX158=true}
    // (3) 이 기기에서 고른 스킨·홈 배치가 서버(또는 캐시)보다 새로우면 화면에서 이김
    const lp=lpRead158(),sat=+(pr&&pr.at)||0;
    if(lp){
      if(lp.at<=sat)lpWrite158(null);
      else{
        if(typeof lp.skin==='string'&&lp.skin)c.ui.skin=lp.skin;
        if(Array.isArray(lp.home)&&lp.home.length){const nh=[],seen=new Set();lp.home.forEach(x=>{const a=ent158(x);if(a&&!seen.has(a[0])){seen.add(a[0]);nh.push(item158(a))}});
          c.ui.home=hmFill158(nh,c.ui.home,id=>id==='week')}
        c.prefs158={...(c.prefs158||{}),at:lp.at,skin:c.ui.skin};FIX158=true}}
    LK158={skin:c.ui.skin,home:JSON.stringify(c.ui.home)};
  }}catch(e){console.error(e)}
  return c}}
// 사용자가 직접 바꾼 것만 기억: 손·키보드 조작 8초 안에 `save('config')`가 불렸고 스킨·홈 배치가 마지막으로 받아들인 것과 다를 때
['pointerdown','pointerup','mouseup','touchend','click','keydown','change'].forEach(t=>addEventListener(t,()=>{GEST158=Date.now()},true));
save=(function(prev){return function(n){
  try{if(n==='config'&&typeof C==='object'&&C&&C.ui&&LK158&&Date.now()-GEST158<8000){
    const sk=C.ui.skin,hm=JSON.stringify(C.ui.home);
    if(LK158.skin!==sk||LK158.home!==hm){const at=Date.now();
      C.prefs158={...(C.prefs158||{}),at,skin:sk};lpWrite158({at,skin:sk,home:JSON.parse(hm)});LK158={skin:sk,home:hm}}}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(save);
// 열 때 서버·캐시와 다른 채로 화면에 올린 것(기기 기억·옛 빌드 흔적 되돌림)은 한 번만 서버에 올려 봄 — 실패·재시도는 v5z.js 몫
render=(function(prev){return function(){
  try{if(FIX158&&!DONE158&&typeof ready!=='undefined'&&ready){FIX158=false;DONE158=true;setTimeout(()=>{try{save('config')}catch(e){console.error(e)}},0)}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(render);
