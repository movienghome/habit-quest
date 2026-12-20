/* ================= v13.145 (w231): 💪 운동 기록 시스템 — 종류·시간·강도·종목·세트 + 타이머(총·세트·휴식) + 운동 달력·주간/월간 통계 (사용자 12/13) =================
   입력: 운동 카드(근력·유산소 옵션 `str143`·`car143`)나 이름이 '운동'인 할 일(주 N회)을 ○ 하면 '어떻게 했나요' 창 대신 운동 기록 창.
     종류(여러 개) → 시간 ± → 강도 → 종목 칩(자주 한 순) → 세트 칩(눌러서 무게·횟수 고침, ↩ 그대로) · 유산소는 거리·분.
     ▶ 타이머: 총 시간 · 세트 시작/끝(세트 시간) · 휴식(세트 끝~다음 세트 시작) · 목표 휴식 알림 · 창을 닫아도 계속(`hq-wk231run`, 떠 있는 알약 💪).
   저장: 기록 한 줄 `e.wk231 = {ty:['s','c','y','o'], dur:분, st:'HH:MM', r7:1~7(옛 rpe 1~3은 읽을 때 2·4·6으로), ex:[{n, ty, rt?, s:[{w,r,d,rs,rt?,u?}], km, m}]}  종목 목록 `C.wk231x`·그날 메모 `DAYS[k].wkm231` (v13.156)` — 점수·주 N회·HP는 카드 그대로(바뀌지 않음).
     `finishCtx` 감쌈(새 기록)·`replaceEntry` 감쌈(고치기)로 붙임. e.dur·e.st도 채워 시간표 ✓ 블록이 실제 한 시간으로 남음.
   보기: 돌아보기 → 몸 기록 안 `#wk231` 칸 — 월 달력(날마다 종류 이모지·분, 누르면 그날 상세) + 주간|월간 통계(운동한 날·시간·볼륨·세트·휴식·강도·종류 비율·막대·내 종목 PR·몸 기록 연동). 종목 누르면 진행 그래프.
   옛 기록(wk231 없이 이름·메모만 있는 운동)은 달력에 💪 한 칸으로만 보임. */
(function(){
const LS_RUN='hq-wk231run',LS_REST='hq-wk231rest';
const TY={s:['💪','근력'],c:['🏃','유산소'],y:['🧘','요가·스트레칭'],o:['🏅','기타']};
const RPE=[null,['😌','가볍게'],['🙂','보통'],['🥵','힘들게']];   // 옛 3단계(읽기만)
const RPE7=[null,['😌','아주 가볍게'],['😊','가볍게'],['🙂','편하게'],['😐','보통'],['😓','약간 힘들게'],['🥵','힘들게'],['😵','한계']];
const r7=w=>w?(w.r7||({1:2,2:4,3:6})[w.rpe]||0):0;
const PARTS=['가슴','등','어깨','하체','팔','코어','전신'];
const DEFCAT={s:[['스쿼트','하체'],['벤치프레스','가슴'],['데드리프트','등'],['오버헤드프레스','어깨'],['랫풀다운','등'],['바벨로우','등'],['레그프레스','하체'],['푸시업','가슴'],['풀업','등'],['플랭크','코어']],
  c:[['러닝'],['걷기'],['자전거'],['수영'],['등산'],['줄넘기'],['로잉'],['계단']],y:[['요가'],['스트레칭'],['필라테스']],o:[['클라이밍'],['구기'],['댄스']]};
const TYS=['s','c','y','o'];
const CARDIO=/러닝|달리기|조깅|걷기|자전거|사이클|수영|등산|줄넘기|로잉|트레드밀|유산소/;
const DEFEX=['스쿼트','벤치프레스','데드리프트','푸시업','풀업','러닝'];
const EXRE=/운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|필라테스|클라이밍|홈트|등산/;
const f1=v=>(Math.round(+v*10)/10).toString();
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+pad(s%60)};
const hmTxt=m=>m>=60?`${Math.floor(m/60)}시간${m%60?' '+m%60+'분':''}`:`${Math.round(m)}분`;
const cl=o=>JSON.parse(JSON.stringify(o));
const isCard=n=>CARDIO.test(n||'')||!!(window.C&&C.wk231x&&(C.wk231x.c||[]).some(z=>z.n===n));

/* ---------- 기록 모으기 ---------- */
function sess231(){const out=[];Object.keys(DAYS).sort().forEach(k=>{const d=DAYS[k];((d&&d.entries)||[]).forEach(e=>{if(e&&e.wk231)out.push({k,e,w:e.wk231})})});return out}
function legacy231(e){if(!e||e.wk231||e.type==='bad'||!(e.kind==='act'||e.kind==='task'||e.kind==='routine'))return false;const a=e.aid?(C.actions||[]).find(y=>y.id===e.aid):null;return EXRE.test(((a&&a.name)||'')+' '+(e.name||''))}
function dayS231(k){const d=DAYS[k],o=[];((d&&d.entries)||[]).forEach(e=>{if(e&&e.wk231)o.push({k,e,w:e.wk231});else if(legacy231(e))o.push({k,e,w:null})});return o}
function minOf(s){return s.w?(+s.w.dur||(+s.e.dur)||0):(+s.e.dur||0)}
function vol(w){let v=0;((w&&w.ex)||[]).forEach(x=>(x.s||[]).forEach(s=>{if(!s.u)v+=(+s.w||0)*(+s.r||0)}));return v}
function sets(w){let n=0;((w&&w.ex)||[]).forEach(x=>n+=(x.s||[]).filter(z=>!z.u).length);return n}
function rests(w){const r=[];((w&&w.ex)||[]).forEach(x=>(x.s||[]).forEach(s=>{if(s.rs)r.push(+s.rs)}));return r}
function e1rm(w,r){return r<=1?w:w*(1+r/30)}
function exHist(name){const o=[];sess231().forEach(s=>{(s.w.ex||[]).forEach(x=>{if(x.n===name)o.push({k:s.k,x,w:s.w,e:s.e})})});return o}
function lastEx(name){const h=exHist(name);return h.length?h[h.length-1].x:null}
function freqEx(){const m={};sess231().forEach(s=>(s.w.ex||[]).forEach(x=>{const o=m[x.n]||(m[x.n]={n:x.n,c:0,l:''});o.c++;if(s.k>o.l)o.l=s.k}));
  const L=Object.values(m).sort((a,b)=>b.c-a.c||(a.l<b.l?1:-1)).map(x=>x.n);DEFEX.forEach(n=>{if(!L.includes(n))L.push(n)});return L.slice(0,8)}

/* ---------- 종목 카탈로그 (C.wk231x={s:[{n,p,rt}],c:[],y:[],o:[]}) — 없으면 기본+내 기록에서 모음 ---------- */
function tyOf(x){if(x.ty)return x.ty;if(x.k==='c')return 'c';if(x.k==='m')return 'o';for(const t of TYS){if(((C.wk231x&&C.wk231x[t])||DEFCAT[t].map(z=>({n:z[0]}))).some(z=>z.n===x.n))return t}return isCard(x.n)?'c':'s'}
function cat(ty){
  if(C.wk231x&&Array.isArray(C.wk231x[ty]))return C.wk231x[ty];
  const L=DEFCAT[ty].map(z=>({n:z[0],...(z[1]?{p:z[1]}:{})})),have=new Set(L.map(z=>z.n)),m={};
  sess231().forEach(s=>(s.w.ex||[]).forEach(x=>{if(tyOf(x)!==ty||have.has(x.n))return;m[x.n]=(m[x.n]||0)+1}));
  Object.keys(m).sort((a,b)=>m[b]-m[a]).forEach(n=>L.push({n}));return L}
function catW(ty){if(!C.wk231x||typeof C.wk231x!=='object')C.wk231x={};if(!Array.isArray(C.wk231x[ty]))C.wk231x[ty]=cat(ty).map(z=>({...z}));return C.wk231x[ty]}
const catItem=(ty,n)=>cat(ty).find(z=>z.n===n)||null;
function catRt(n){for(const t of TYS){const z=catItem(t,n);if(z&&z.rt)return z.rt}return 0}
/* 쉬는 시간 우선순위: 세트 > 이 운동 안 종목 > 종목 기본(카탈로그) > 내 기본 */
function restFor(x,si){const s=x&&x.s&&x.s[si];return (s&&s.rt)||(x&&x.rt)||(x&&catRt(x.n))||restTarget()}

/* ---------- 타이머 상태 ---------- */
let RUN=null;try{RUN=JSON.parse(localStorage.getItem(LS_RUN)||'null')}catch(e){}
const restTarget=()=>{const v=+localStorage.getItem(LS_REST);return v>=15&&v<=600?v:90};
function persist(){try{if(RUN)localStorage.setItem(LS_RUN,JSON.stringify(RUN));else localStorage.removeItem(LS_RUN)}catch(e){}}
function lastSet(){if(!RUN)return null;const x=(RUN.wk.ex||[]).find(y=>y.n===RUN.cx);return x&&x.s&&x.s.length?x.s[x.s.length-1]:null}

/* ---------- 기록 창 ---------- */
const isExAct=a=>!!(a&&((a.opts||[]).some(o=>o.id==='str143'||o.id==='car143')||String(a.name||'').trim()==='운동'));
const isExTask=t=>!!(t&&String(t.title||'').trim()==='운동');
function isEx(S){if(!S)return false;if(S.e)return !!(S.e.wk231||isExAct(S.a));return isExAct(S.a)||isExTask(S.t)}
function initWk(S){
  if(S.wk)return S.wk;
  if(S.e&&S.e.wk231)S.wk=cl(S.e.wk231);
  else if(!S.e&&RUN){S.wk=RUN.wk;const d=draftGet();if(d&&!S.note)S.note=d.note||''}
  else if(!S.e&&draftGet()){const d=draftGet();S.wk=d.wk;if(!S.note)S.note=d.note||'';S.v241=d.v==='run'?'':(d.v||'');S.rest241=1}
  else{const L=sess231().pop(),w=L&&L.w;S.wk={ty:w&&w.ty&&w.ty.length?w.ty.slice():['s'],dur:(w&&+w.dur)||45,r7:4,ex:[]}}
  if(!S.wk.ty||!S.wk.ty.length)S.wk.ty=['s'];if(!S.wk.ex)S.wk.ex=[];if(!S.wk.r7&&S.wk.rpe){S.wk.r7=r7(S.wk)}delete S.wk.rpe;
  return S.wk}
function syncVid(S){if(!S.a||S.e&&S.e.kind!=='act')return;const o=S.a.opts||[],w=S.wk;
  if(w.ty.includes('s')&&o.some(x=>x.id==='str143'))S.vid='str143';else if(w.ty.includes('c')&&o.some(x=>x.id==='car143'))S.vid='car143'}
function sumWk(w){const st=sets(w),r=rests(w);return {st,vol:vol(w),rs:r.length?r.reduce((a,b)=>a+b,0):0,ra:r.length?r.reduce((a,b)=>a+b,0)/r.length:0}}
function setChip(x,xi,si,sel){const s=x.s[si];return `<span class="st231${sel?' on':''}${s.u?' wu':''}" data-w231="sel" data-xi="${xi}" data-si="${si}">${s.u?'🔥 ':''}${f1(s.w||0)}×${s.r||0}${s.d||s.rs||s.rt?`<i>${s.d?mmss(s.d)+(s.rs?' · ':''):''}${s.rs?'휴'+mmss(s.rs):''}${!s.rs&&s.rt?'목표 '+mmss(s.rt):''}</i>`:''}</span>`}
const RTCH=[30,60,90,120,180,300];
/* ---------- 🏃 러닝 구간(웜업·달림·걷기·쿨다운) · 프로그램(런데이 등) · 워치 랩 붙여넣기 (v13.157) ----------
   x.seg=[{t:'w'|'r'|'k'|'c', d:초, km, pc:초/km(직접 적은 것, pm=1), hr}] · x.pg={n,w,i} · x.wt={km,pc,hr,cad}(워치 전체 값)
   x.km·x.m은 구간 합으로 늘 맞춰 둠(통계·달력은 그대로 읽음). 프로그램 틀 C.wk231p=[{n,segs:[{t,d}]}] · 루틴 C.wk231r=[{n,ty,ex}] */
const isRun=n=>/러닝|달리기|조깅/.test(n||'');
const SGT={w:'웜업',r:'달림',k:'걷기',c:'쿨다운'},SGC={w:'w',r:'r',k:'z',c:'cd'},SGD={w:300,r:180,k:90,c:300},SGO=['w','r','k','c'];
const fmtP=p=>p>0&&isFinite(p)?Math.floor(Math.round(p)/60)+"′"+pad(Math.round(p)%60)+"″":'—';
function parseT(v){v=String(v||'').trim();if(!v)return 0;if(/:/.test(v)){const a=v.split(':').map(Number);if(a.some(isNaN))return 0;return a.length===3?a[0]*3600+a[1]*60+a[2]:a[0]*60+a[1]}const n=parseFloat(v);return isNaN(n)?0:Math.round(n*60)}
function parseP(v){v=String(v||'').trim();let m=v.match(/^(\d{1,2})\s*['′’:"″.,\s]\s*(\d{1,2})\s*["″초]?$/)||v.match(/^(\d{1,2})(\d{2})$/);/* v13.220: 숫자만 530·1000 → 5′30″·10′00″ */
  if(!m){m=v.match(/(\d+)\s*['′’:]\s*(\d+)/)}if(!m)return 0;const a=+m[1],b=+m[2];return b<60?a*60+b:0}
function parseIvList(v){const toks=String(v||'').replace(/[,，]/g,' ').replace(/\s*[x×]\s*(\d+)/gi,' ×$1 ').trim().split(/\s+/).filter(Boolean),out=[];let grp=[];
  const one=t=>{const m=/^(\d+)\s*분\s*(\d+)?\s*초?$/.exec(t);if(m)return (+m[1])*60+(+m[2]||0);const q=/^(\d+)\s*초$/.exec(t);if(q)return +q[1];return parseT(t)};
  toks.forEach(t=>{const r=/^×(\d+)$/.exec(t);if(r){const n=Math.max(1,Math.min(30,+r[1]));const g=grp.slice();for(let i=1;i<n;i++)g.forEach(d=>out.push(d));grp=[];return}
    const d=one(t);if(d>0){out.push(d);grp.push(d)}});
  return out.slice(0,80)}
function pcSync(x,k){if(!x||x.seg||!x.wt||!(+x.wt.pc>0))return false;const p=+x.wt.pc;let ch=false;
  if(k==='km'&&x.km>0){const m=Math.round(x.km*p/60);if(m!==x.m){x.m=m;ch=true}}
  else if(k==='m'&&x.m>0){const km=Math.round(x.m*60/p*100)/100;if(km!==x.km){x.km=km;ch=true}}
  x.wt.km=+x.km||0;if(!x.wt.km)delete x.wt.km;return ch}
const segP=g=>g.pc||(g.km>0&&g.d>0?g.d/g.km:0);
function segTot(x){const sg=x.seg||[];let d=0,km=0,rd=0,rk=0;sg.forEach(g=>{d+=+g.d||0;km+=+g.km||0;if(g.t==='r'){rd+=+g.d||0;rk+=+g.km||0}});return {d,km,p:km>0?d/km:0,rd,rk,rp:rk>0?rd/rk:0}}
function syncSeg(x){const t=segTot(x);x.km=Math.round(t.km*100)/100;x.m=Math.round(t.d/60)}
function segNew(t,d){return {t,d:d||SGD[t]||0,km:0}}
function lastRun(pn){const L=sess231();for(let i=L.length-1;i>=0;i--){const x=(L[i].w.ex||[]).find(y=>y.seg&&y.seg.length&&(!pn||(y.pg&&y.pg.n===pn)));if(x)return x}return null}
const progs=()=>Array.isArray(C.wk231p)?C.wk231p:[];
function parseLaps(txt){const rows=String(txt||'').split(/\n/).map(l=>l.trim()).filter(Boolean),out=[];
  rows.forEach(l=>{const tk=l.replace(/km/gi,'').split(/[\s,\t|]+/).filter(Boolean);let d=0,km=0,pc=0,hr=0,seenT=false;
    tk.forEach(t=>{if(/['′’″"]/.test(t)||(/^\d+:\d\d$/.test(t)&&seenT)){pc=parseP(t.replace(/["″]/g,''))||pc}
      else if(/^\d+:\d\d(:\d\d)?$/.test(t)&&!seenT){d=parseT(t);seenT=true}
      else if(/^\d*\.\d+$/.test(t)){km=parseFloat(t)}
      else if(/^\d+$/.test(t)){const n=+t;if(!seenT&&!d&&n<=300){d=n*60;seenT=true}else if(n>=30&&n<=230)hr=n}});
    if(!km&&d&&pc)km=Math.round(d/pc*100)/100;if(d||km)out.push({t:'r',d,km,...(pc&&(!km||Math.abs(d/km-pc)>3)?{pc,pm:1}:{}),...(hr?{hr}:{})})});
  if(out.length>=2){out[0].t='w';out[out.length-1].t='c';const ps=out.slice(1,-1).map(segP).filter(Boolean).sort((a,b)=>a-b),med=ps.length?ps[Math.floor(ps.length/2)]:0;
    out.slice(1,-1).forEach(g=>{const p=segP(g);g.t=med&&p>med*1.3?'k':'r'})}
  return out}
const sid=g=>g.id||(g.id='g'+Math.random().toString(36).slice(2,8));
const runNo=(x,i)=>{let n=0;for(let j=0;j<=i;j++)if(x.seg[j].t==='r')n++;return n};
function segRow(x,xi,g,i){sid(g);const run=g.t==='r',hand=`<span class="hand fh sgh231" data-drag="row:${g.id}" data-dragmode="now" aria-label="구간 끌어서 순서 바꾸기">⋮⋮</span>`;
  const lab=run?`🏃 러닝 ${runNo(x,i)}`:g.t==='k'?'🚶 걷기':SGT[g.t];
  const chip=`<span class="k231 ${SGC[g.t]}" data-w231="sgty" data-xi="${xi}" data-i="${i}" title="눌러서 종류 바꾸기">${lab}</span>`;
  const tin=`<input enterkeyhint="next" data-sg="d" data-xi="${xi}" data-i="${i}" inputmode="numeric" value="${g.d?mmss(g.d):''}" placeholder="0:00" aria-label="시간">`;
  const rm=`<button type="button" class="x" data-w231="sgrm" data-xi="${xi}" data-i="${i}" aria-label="구간 지우기">×</button>`;
  if(!run)return `<div class="sg231 lite" data-rowid="${g.id}">${hand}${chip}${tin}${rm}</div>`;
  return `<div class="sg231 run" data-rowid="${g.id}">${hand}${chip}${tin}<input enterkeyhint="next" data-sg="km" data-xi="${xi}" data-i="${i}" inputmode="decimal" value="${g.km?String(Math.round(g.km*100)/100):''}" placeholder="km" aria-label="거리">`+
    `<input enterkeyhint="next" data-sg="pc" data-xi="${xi}" data-i="${i}" inputmode="numeric" value="${segP(g)?fmtP(segP(g)):''}" placeholder="530" aria-label="평균 페이스 (숫자만 530 → 5′30″)"><input data-sg="hr" data-xi="${xi}" data-i="${i}" inputmode="numeric" value="${g.hr||''}" placeholder="♥" aria-label="평균 심박">${rm}</div>`}
const anySeg=w=>(w.ex||[]).some(x=>x.seg);
function runSum(w){let d=0,km=0,rd=0,rk=0,n=0;(w.ex||[]).forEach(x=>{if(!x.seg||!x.seg.length)return;const t=segTot(x);d+=t.d;km+=t.km;rd+=t.rd;rk+=t.rk;n+=x.seg.filter(g=>g.t==='r').length});return {d,km,rd,rk,n}}
function runTopIn(w){const t=runSum(w);if(!t.d&&!t.km)return '<span class="mu">구간을 적으면 여기에 오늘 러닝이 요약돼요</span>';
  return `🏃 오늘 러닝 <b>${Math.round(t.km*100)/100}km</b> · <b>${hmTxt(Math.round(t.d/60))}</b> · 평균 <b>${fmtP(t.km>0?t.d/t.km:0)}</b>${t.n?` · 러닝 ${t.n}회${t.rk>0?' 평균 <b>'+fmtP(t.rd/t.rk)+'</b>':''}`:''}`}
const runTop=w=>anySeg(w)?`<div class="rsum231" id="rsum231">${runTopIn(w)}</div>`:'';
function runBlock(S,x,xi,head){
  const rm=`<button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button>`;
  if(!x.seg)return `<div class="ex231">${head}${rm}</div>
    <div class="row231"><span class="mu">거리</span>${stpn('km',xi,1,f1(x.km||0),'km')}<span class="mu">시간</span>${stpn('m',xi,1,x.m||0,'분')}</div>
    <div class="row231"><span class="mu">평균 페이스</span><input data-np="pc" data-xi="${xi}" class="ivi" inputmode="numeric" placeholder="530" value="${x.wt&&x.wt.pc?fmtP(x.wt.pc):''}" aria-label="평균 페이스 (숫자만 530 → 5′30″)"><span class="mu">거리·시간·페이스 중 두 칸만 적으면 나머지는 계산</span></div>
    <div class="row231"><span class="c231" data-w231="sgon" data-xi="${xi}">🏃 구간으로 기록 <small class="mu">웜업·러닝·걷기·쿨다운</small></span></div></div>`;
  S.sgx=xi;const pl=progs(),pg=x.pg;
  let h=`<div class="ex231">${head}${rm}</div>
    <div class="chips231" style="margin-top:6px"><span class="c231${!pg?' on':''}" data-w231="pgfree" data-xi="${xi}">자유 러닝</span>${pl.map(q=>`<span class="c231${pg&&pg.n===q.n?' on':''}" data-w231="pgsel" data-xi="${xi}" data-n="${esc(q.n)}">${esc(q.n)}</span>`).join('')}<span class="c231 add" data-w231="pgnew" data-xi="${xi}">＋ 프로그램 저장</span></div>`;
  if(S.pgnew===xi)h+=`<div class="row231"><input id="wk231pn" maxlength="24" placeholder="예: 런데이 초보 30분" value="${esc((pg&&pg.n)||'')}" style="flex:1"><button type="button" class="btn sm" data-w231="pgsave" data-xi="${xi}">저장</button></div>`;
  if(pg)h+=`<div class="row231"><span class="mu">회차</span>${stp('pgw',xi,-1,(pg.w||1)+'주',1)}${stp('pgi',xi,-1,(pg.i||1)+'회',1)}<span class="c231" data-w231="pgcopy" data-xi="${xi}">↩ 지난 회차 복사</span></div>`;
  else h+=`<div class="row231"><span class="c231" data-w231="pgcopy" data-xi="${xi}">↩ 지난 러닝 복사</span></div>`;
  if(x.seg.some(g=>g.t==='r'))h+=`<div class="sg231 run hd"><span></span><span></span><span>시간</span><span>거리km</span><span>페이스</span><span>심박</span><span></span></div><div class="mu" style="margin:0 2px 4px">⌨ 페이스는 숫자만 · <b>530</b> → 5′30″ · 시간·거리를 적으면 자동 계산 · 줄바꿈(다음) 키로 다음 칸</div>`;
  h+=`<div class="sgl231" data-drop="reorder:sg231">${x.seg.map((g,i)=>segRow(x,xi,g,i)).join('')}</div>`;
  h+=`<div class="chips231 sm2" style="margin-top:6px">${[['r','🏃 ＋ 러닝'],['k','🚶 ＋ 걷기'],['w','＋ 웜업'],['c','＋ 쿨다운']].map(a=>`<span class="c231" data-w231="sgadd" data-xi="${xi}" data-k="${a[0]}">${a[1]}</span>`).join('')}<span class="c231" data-w231="sgpaste" data-xi="${xi}">📋 워치 랩 붙여넣기</span><span class="c231" data-w231="sgwt" data-xi="${xi}">⌚ 워치 전체값</span></div>`;
  const iv=S.iv||{n:6,r:'4:00',z:'2:00'};
  h+=`<div class="row231"><span class="mu">인터벌 만들기</span><span class="mu">러닝</span><input data-iv="r" data-xi="${xi}" class="ivi" value="${esc(iv.r)}"><span class="mu">걷기</span><input data-iv="z" data-xi="${xi}" class="ivi" value="${esc(iv.z)}"><span class="mu">×</span><input data-iv="n" data-xi="${xi}" class="ivi" inputmode="numeric" value="${iv.n}"><span class="c231${iv.e==='z'?'':' on'}" data-w231="sgend" data-xi="${xi}" data-k="r">러닝으로 끝</span><span class="c231${iv.e==='z'?' on':''}" data-w231="sgend" data-xi="${xi}" data-k="z">걷기로 끝</span><button type="button" class="btn sm" data-w231="sgmk" data-xi="${xi}">만들기</button></div>
    <div class="row231"><span class="mu">시간 제각각</span><input data-iv="l" data-xi="${xi}" class="ivi" style="flex:1;min-width:0;width:auto" placeholder="1:30 2:00 ×8 1:30  (러닝·걷기 번갈아, ×8은 앞 묶음 8번)" value="${esc(iv.l||'')}"><button type="button" class="btn sm" data-w231="sgls" data-xi="${xi}">만들기</button></div>
    <div class="row231"><span class="c231" data-w231="sgone" data-xi="${xi}">＋ 러닝 한 번 더</span><span class="mu">마지막 걷기·러닝 시간 그대로 이어붙여요 · 구간 시간은 줄마다 눌러서 고쳐요</span></div>`;
  if(S.paste===xi)h+=`<div class="pop231"><div class="mu">한 줄 = 한 구간 · 시간 거리 페이스 (심박은 선택) — 예: <code>4:00 0.85 4'42" 150</code>. 첫 줄은 웜업, 끝 줄은 쿨다운으로, 가운데는 느리면 걷기로 짐작해요(눌러서 바꾸기).</div><textarea id="wk231paste" rows="5" placeholder="5:00 0.40 12'30&#10;3:00 0.46 6'31"></textarea><div class="row231" style="justify-content:flex-end"><button type="button" class="btn sm" data-w231="sgpok" data-xi="${xi}">구간으로 넣기</button></div></div>`;
  const wt=x.wt||{};
  if(S.wtx===xi||x.wt)h+=`<div class="row231"><span class="mu">⌚ 워치 전체</span><input data-wt="km" data-xi="${xi}" class="ivi" inputmode="decimal" placeholder="거리km" value="${wt.km||''}"><input data-wt="pc" data-xi="${xi}" class="ivi" placeholder="평균 페이스" value="${wt.pc?fmtP(wt.pc):''}"><input data-wt="hr" data-xi="${xi}" class="ivi" inputmode="numeric" placeholder="평균 심박" value="${wt.hr||''}"><input data-wt="cad" data-xi="${xi}" class="ivi" inputmode="numeric" placeholder="케이던스" value="${wt.cad||''}"></div>`;
  return h+'</div>'}
function segMin(w){let d=0;(w.ex||[]).forEach(x=>{if(x.seg&&x.seg.length)d+=segTot(x).d});return Math.round(d/60)}
function autoDur(w){if(w.dm)return;const m=segMin(w);if(m>0)w.dur=m}
function updSeg(xi){const S=sheetCtx;if(!S||!S.wk)return;const x=S.wk.ex[xi];if(!x)return;syncSeg(x);autoDur(S.wk);const el=document.getElementById('rsum231');if(el)el.innerHTML=runTopIn(S.wk);const d=document.getElementById('wk231dur');if(d&&!S.wk.dm)d.value=S.wk.dur}
addEventListener('keydown',ev=>{const t=ev.target;if(ev.key!=='Enter'||!t||!t.dataset||!(t.dataset.sg||t.dataset.wt))return;const all=[...document.querySelectorAll('input[data-sg],input[data-wt]')],n=all[all.indexOf(t)+1];ev.preventDefault();if(n){n.focus();n.select&&n.select()}else t.blur()});
addEventListener('change',ev=>{const t=ev.target,S=sheetCtx;if(!t||!S||!S.wk||!t.dataset)return;const xi=+t.dataset.xi,x=S.wk.ex[xi];if(!x)return;
  if(t.dataset.sg){const g=(x.seg||[])[+t.dataset.i];if(!g)return;const f=t.dataset.sg;
    if(f==='d'){g.d=parseT(t.value);t.value=g.d?mmss(g.d):'';if(!g.pm)delete g.pc}
    else if(f==='km'){g.km=Math.max(0,parseFloat(String(t.value).replace(',','.'))||0);if(!g.pm)delete g.pc}
    else if(f==='pc'){const p=parseP(t.value);if(p){g.pc=p;g.pm=1;t.value=fmtP(p);if(g.d&&!g.km)g.km=Math.round(g.d/p*100)/100}else{delete g.pc;delete g.pm;if(t.value.trim())toast('페이스는 숫자만 적어도 돼요 · 예: 530 → 5′30″')}}
    else if(f==='hr'){const n=Math.round(+t.value)||0;if(n)g.hr=n;else delete g.hr}
    const row=t.closest('.sg231');if(row){const km=row.querySelector('[data-sg=km]'),pc=row.querySelector('[data-sg=pc]');if(km)km.value=g.km?String(Math.round(g.km*100)/100):'';if(pc&&f!=='pc')pc.value=segP(g)?fmtP(segP(g)):''}updSeg(xi);return}
  if(t.dataset.np){const p=parseP(t.value);
    if(p){x.wt=x.wt||{};x.wt.pc=p;t.value=fmtP(p);if(x.km>0)pcSync(x,'km');else if(x.m>0)pcSync(x,'m');x.wt.km=+x.km||0;if(!x.wt.km)delete x.wt.km;draw231()}
    else{if(x.wt){delete x.wt.pc;delete x.wt.km;if(!Object.keys(x.wt).length)delete x.wt}if(t.value.trim())toast('페이스는 숫자만 적어도 돼요 · 예: 530 → 5′30″')}return}
  if(t.dataset.iv){S.iv=S.iv||{n:6,r:'4:00',z:'2:00'};S.iv[t.dataset.iv]=t.value;return}
  if(t.dataset.wt){const f=t.dataset.wt;x.wt=x.wt||{};if(f==='pc'){const p=parseP(t.value);if(p){x.wt.pc=p;t.value=fmtP(p)}else delete x.wt.pc}else{const n=parseFloat(String(t.value).replace(',','.'))||0;if(n)x.wt[f]=n;else delete x.wt[f]}if(!Object.keys(x.wt).length)delete x.wt;updSeg(xi)}});
function exBlock(S,x,xi){
  const w=S.wk,last=lastEx(x.n),ty=tyOf(x),rtd=x.rt||catRt(x.n);
  const head=`<div class="h"><b>${esc(x.n)}</b>${RUN&&RUN.cx===x.n?'<small>지금 종목</small>':''}${rtd&&ty==='s'?`<small class="mu">휴식 기본 ${mmss(rtd)}</small>`:''}`;
  if(isRun(x.n)&&(ty==='c'||x.k==='c'))return runBlock(S,x,xi,head);
  if(ty==='c'||x.k==='c'){return `<div class="ex231">${head}<button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button></div>
    <div class="row231"><span class="mu">거리</span>${stpn('km',xi,1,f1(x.km||0),'km')}<span class="mu">시간</span>${stpn('m',xi,1,x.m||0,'분')}</div></div>`}
  if(ty==='y'||ty==='o'||x.k==='m'){return `<div class="ex231">${head}<button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button></div>
    <div class="row231"><span class="mu">시간</span>${stpn('m',xi,1,x.m||0,'분')}</div></div>`}
  const sel=S.sel&&S.sel[0]===xi?S.sel[1]:-1,sx=sel>=0?x.s[sel]:null;
  let ed='';
  if(sx){const cur=restFor(x,sel),sc=S.rsc||'set';
    ed=`<div class="row231"><span class="mu">무게</span>${stpn('w',xi,2.5,f1(sx.w||0),'kg')}<span class="mu">횟수</span>${stpn('r',xi,1,sx.r||0,'회')}<button type="button" class="x" data-w231="rmset" data-xi="${xi}" aria-label="세트 지우기">🗑</button></div>
    <div class="row231"><span class="c231${sx.u?' on':''}" data-w231="wu" data-xi="${xi}">🔥 워밍업</span><span class="mu">쉬는 시간</span>${stp('srt',xi,-15,mmss(cur),15)}</div>
    <div class="chips231 rt231">${RTCH.map(v=>`<span class="c231${cur===v?' on':''}" data-w231="srt" data-xi="${xi}" data-v="${v}">${mmss(v)}</span>`).join('')}</div>
    <div class="chips231 rt231">${[['set','이 세트만'],['ex','이 종목 기본으로'],['after','뒤 세트 전부']].map(a=>`<span class="c231${sc===a[0]?' on':''}" data-w231="rsc" data-k="${a[0]}">${a[1]}</span>`).join('')}</div>${sx.u?'<div class="mu">워밍업 세트는 볼륨·PR·세트 수에서 빠져요</div>':''}`}
  return `<div class="ex231">${head}
    ${last&&last.s&&last.s.length&&!x.s.length?`<small class="mu">지난번 ${last.s.length}세트 · ${f1(last.s[0].w||0)}kg × ${last.s[0].r||0} <u data-w231="same" data-xi="${xi}">↩ 그대로</u></small>`:''}
    <button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button></div>
    <div class="sets231">${x.s.map((s,si)=>setChip(x,xi,si,si===sel)).join('')}<span class="st231 add" data-w231="addset" data-xi="${xi}">＋ 세트</span></div>${ed}</div>`}
function stpn(k,xi,d,val,unit){return `<span class="stp231"><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${-Math.abs(d)}">−</button><span class="num231"><input class="nv231" data-nv="${k}" data-xi="${xi}" type="number" inputmode="decimal" step="any" min="0" value="${val}" aria-label="${unit}">${unit}</span><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${Math.abs(d)}">＋</button></span>`}
function stp(k,xi,d,txt,step){return `<span class="stp231"><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${-Math.abs(step)}">−</button><span>${txt}</span><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${Math.abs(step)}">＋</button></span>`}
function timerBlock(S){
  if(!RUN)return `<div class="tm231"><button type="button" class="btn ghost sm" data-w231="start">▶ 타이머로 하기 <small class="mu">총 시간 · 세트 · 휴식</small></button></div>`;
  const cardio=isCard(RUN.cx),ph=RUN.ph,rt=restTarget();
  const big=cardio?'':ph==='idle'?`<button type="button" class="btn big231" data-w231="setgo">▶ 세트 시작</button>`:ph==='set'?`<button type="button" class="btn big231" data-w231="setend">✓ 세트 끝 · 휴식 시작</button>`:`<button type="button" class="btn big231" data-w231="setgo">▶ 다음 세트 시작</button>`;
  return `<div class="tm231 on"><div class="clk231"><span class="mu">총</span><b data-t231="tot">0:00</b>${cardio?'':`<span class="mu">${ph==='set'?'세트':ph==='rest'?'휴식':'대기'}</span><b data-t231="ph">0:00</b>`}</div>${big}
    <div class="row231" style="justify-content:space-between"><span class="mu">내 기본 휴식 ${stp('rt',0,-15,rt+'초',15)}</span><span><button type="button" class="btn ghost sm" data-w231="end">■ 운동 끝</button> <button type="button" class="btn ghost sm" data-w231="drop">타이머 취소</button></span></div></div>`}
const areaNm=id=>((C.areas||[]).find(z=>z.id===id)||{}).name||id;
const cardOf231=()=>(C.actions||[]).find(a=>String(a.name||'').trim()==='운동')||(C.actions||[]).find(isExAct)||null;
function exBox(S,t,w){
  const L=cat(t).map(z=>z.n);w.ex.forEach(x=>{if(tyOf(x)===t&&!L.includes(x.n))L.push(x.n)});
  return `<div class="sub231"><div class="lbl231" style="margin-top:2px">${TY[t][0]} ${TY[t][1]} 세부 종목 <span>(눌러서 추가)</span><u class="ed231" data-w231="exed" data-k="${t}">✎ 편집</u></div>
   <div class="chips231">${L.map(n=>`<span class="c231${w.ex.some(x=>x.n===n)?' on':''}" data-w231="exn" data-n="${esc(n)}" data-k="${t}">${esc(n)}</span>`).join('')}<span class="c231 add" data-w231="newex" data-k="${t}">＋ 새 종목</span></div>
   ${S.newex===t?`<div class="row231"><input id="wk231n" maxlength="20" placeholder="종목 이름" style="flex:1"><button type="button" class="btn sm" data-w231="newok" data-k="${t}">추가</button></div>`:''}</div>`}
function exEditHTML(S){
  const t=S.exed,L=cat(t),ed=S.exedit,item=ed?L.find(z=>z.n===ed):null;
  let h=`<div class="sh"><h3>✎ 종목 편집</h3><button class="x" data-w231="exback" aria-label="기록 창으로">×</button></div><div class="wk231">
   <div class="chips231">${TYS.map(k=>`<span class="c231${t===k?' on':''}" data-w231="exed" data-k="${k}">${TY[k][0]} ${TY[k][1]}</span>`).join('')}</div>
   <div class="lbl231">끌어서 순서 바꾸기 <span>(내 순서가 기본)</span></div><div data-drop="reorder:ex231" class="exl231">`;
  h+=L.map(z=>`<div class="exr231" data-rowid="${esc(z.n)}"><span class="hand fh" data-drag="row:${esc(z.n)}" data-dragmode="now" aria-label="${esc(z.n)} 끌어서 순서 바꾸기">⋮⋮</span><b>${esc(z.n)}</b><span class="mu" style="margin-left:auto">${[z.p,z.rt?'휴 '+mmss(z.rt):''].filter(Boolean).join(' · ')}</span><button type="button" class="linkbtn" data-w231="exedit" data-n="${esc(z.n)}" aria-label="${esc(z.n)} 고치기">✎</button><button type="button" class="linkbtn" data-w231="exdel" data-n="${esc(z.n)}" aria-label="${esc(z.n)} 빼기">🗑</button></div>`).join('')||'<div class="mu">종목이 없어요</div>';
  h+=`</div><div class="row231"><span class="c231 add" data-w231="exadd">＋ 종목 추가</span></div>`;
  if(S.exadd)h+=`<div class="pop231"><div class="row231"><span class="mu">이름</span><input id="wk231en" maxlength="20" placeholder="종목 이름" value="${esc(S.enval||'')}" style="flex:1"></div>${t==='s'?`<div class="chips231">${PARTS.map(p=>`<span class="c231${S.exp===p?' on':''}" data-w231="expart" data-k="${p}">${p}</span>`).join('')}</div>`:''}<div class="row231" style="justify-content:flex-end"><button type="button" class="btn sm" data-w231="exaddok">추가</button></div></div>`;
  if(item){const p=S.exp!=null?S.exp:(item.p||''),rt=S.exrt!=null?S.exrt:(item.rt||0);
    h+=`<div class="pop231"><div class="mu">✎ ${esc(item.n)}</div><div class="row231"><span class="mu">이름</span><input id="wk231en" maxlength="20" value="${esc(S.enval!=null?S.enval:item.n)}" style="flex:1"></div>
     ${t==='s'?`<div class="chips231">${PARTS.map(q=>`<span class="c231${p===q?' on':''}" data-w231="expart" data-k="${q}">${q}</span>`).join('')}</div><div class="row231"><span class="mu">기본 휴식</span>${stp('ert',0,-15,rt?mmss(rt):'내 기본',15)}</div>`:''}
     <div class="mu" style="margin-top:6px">이름을 바꾸면</div><div class="row231"><button type="button" class="btn sm" data-w231="exok" data-h="1">지난 기록도 같이 바꾸기</button><button type="button" class="btn sm ghost" data-w231="exok" data-h="0">앞으로만</button></div></div>`}
  h+=`<div class="mu" style="margin-top:8px">🗑는 칩에서만 빼요 — 지난 기록·통계는 그대로 남아요</div><div class="row231" style="justify-content:flex-end"><button type="button" class="btn" data-w231="exback">‹ 기록 창으로</button></div></div>`;
  return h}
/* ---------- v13.178: 번핏처럼 단계 화면 — ① 종목 고르기(pick) ② 계획(plan: 총 볼륨·번호 카드·끌어서 순서) ③ 진행(run: 세트 표·N세트 완료·휴식 자동) ④ 마무리(fin: 시간·난이도·컨디션·메모)
   자동저장: 새 기록은 바꿀 때마다 기기에 보관(`hq-wk241d`, 18시간) — 창이 닫혀도(뒤로·×) 다시 열면 이어짐, 저장하면 지움. 폰 뒤로 단추는 창만 닫음(history 한 칸).
   맨몸: 종목 `x.bw=1`(카탈로그 `bw` 기본) → 세트 무게 = 그날 체중 `x.bwk`(+추가 `s.a`), 그날 몸무게가 없으면 가장 가까운 지난 몸무게. */
const LS_DRAFT='hq-wk241d',BWRE=/푸시업|팔굽|풀업|턱걸이|친업|딥스|플랭크|크런치|싯업|윗몸|버피|런지|맨몸|에어 ?스쿼트|레그 ?레이즈|마운틴|브릿지|점핑|인버티드/;
function draftGet(){try{const d=JSON.parse(localStorage.getItem(LS_DRAFT)||'null');if(d&&d.wk&&Date.now()-d.t<18*3600000)return d}catch(e){}return null}
function draftSave(S){S=S||sheetCtx;if(!S||S.e||!S.wk||!isEx(S))return;try{const n=$('sxNote');if(n)S.note=n.value;localStorage.setItem(LS_DRAFT,JSON.stringify({wk:S.wk,note:S.note||'',v:S.v241||'',t:Date.now()}))}catch(e){}if(RUN&&RUN.wk===S.wk)persist()}
function draftClear(){try{localStorage.removeItem(LS_DRAFT)}catch(e){}}
function bwDef(n){for(const t of TYS){const z=catItem(t,n);if(z&&z.bw!=null)return !!z.bw}return BWRE.test(n||'')}
const isBw=x=>!!(x&&x.bw);
function bwAt(k){k=k||dateKey();const d=DAYS[k];if(d&&+d.weight)return {kg:+d.weight,k};let best=null;Object.keys(DAYS).forEach(q=>{if(q<k&&DAYS[q]&&+DAYS[q].weight&&(!best||q>best))best=q});return best?{kg:+DAYS[best].weight,k:best}:null}
const dayOfS=S=>(S&&(S.d69||(S.edit&&S.edit.date)))||dateKey();
function fixBw(S){const w=S&&S.wk;if(!w)return;const b=bwAt(dayOfS(S));(w.ex||[]).forEach(x=>{if(!isBw(x))return;x.bwk=b?b.kg:0;(x.s||[]).forEach(s=>{s.a=Math.round((+s.a||0)*10)/10;s.w=Math.round((x.bwk+s.a)*10)/10})})}
function partOf(n){for(const t of TYS){const z=catItem(t,n);if(z&&z.p)return z.p}return ''}
function syncTy(w){const t=[...new Set((w.ex||[]).map(tyOf))];if(t.length)w.ty=TYS.filter(k=>t.includes(k))}
const isStr=x=>tyOf(x)==='s'&&x.k!=='c'&&x.k!=='m';
const curSet=x=>(x.s||[]).findIndex(s=>!s.ok);
const exDone=x=>isStr(x)?((x.s||[]).length>0&&curSet(x)<0):!!x.ok;
const wLbl=(x,s)=>isBw(x)?('맨몸'+(+s.a?'+'+f1(s.a)+'kg':'')):f1(s.w||0)+'kg';
function exLine(x){const ty=tyOf(x);
  if(ty==='c'||x.k==='c'){if(x.seg&&x.seg.length){const t=segTot(x);return `${x.seg.length}구간 · ${f1(t.km)}km · ${Math.round(t.d/60)}분`}return `${f1(x.km||0)}km · ${x.m||0}분`}
  if(ty==='y'||ty==='o'||x.k==='m')return `${x.m||0}분`;
  const A=x.s||[],L=A.filter(z=>!z.u),wu=A.length-L.length;if(!A.length)return '세트를 정해 주세요';
  let t='';if(L.length)t=L.every(s=>wLbl(x,s)===wLbl(x,L[0])&&+s.r===+L[0].r)?`${L.length}세트 × ${wLbl(x,L[0])} × ${L[0].r||0}회`:`${L.length}세트 · `+L.map(s=>isBw(x)?(s.r||0)+'회':f1(s.w||0)+'×'+(s.r||0)).join(' · ');
  return (wu?'🔥'+wu+' ':'')+t}
function prefill(x){if(!isStr(x)||(x.s||[]).length)return;const l=lastEx(x.n);
  if(l&&l.s&&l.s.length)x.s=l.s.map(s=>({w:s.w||0,r:s.r||0,...(s.u?{u:1}:{}),...(+s.a?{a:+s.a}:{})}));
  else x.s=[0,1,2].map(()=>isBw(x)?{w:0,r:10}:{w:5,r:10})}
const hd=(t,back)=>`<div class="sh">${back?`<button type="button" class="bk241" data-w231="v" data-k="${back}" aria-label="뒤로">‹</button>`:''}<h3>${t}</h3><button type="button" class="stat231" data-w231="stats" aria-label="지난 운동·통계 보기" title="지난 운동·통계">📊</button><button class="x" data-sheet="close" aria-label="닫기">×</button></div>`;
function steps(S,v){const L=[['pick','종목'],['plan','계획'],...(S.e?[]:[['run','운동']]),['fin','마무리']];
  return `<div class="sp241">${L.map(([k,t],i)=>`<span class="${k===v?'on':''}" data-w231="v" data-k="${k}">${i+1} ${t}</span>`).join('<i>›</i>')}</div>`}
function view(S,w){let v=S.v241||(RUN&&!S.e?'run':w.ex.length?'plan':'pick');if(v==='run'&&(!RUN||S.e))v='plan';return v}
function draw231(){
  const S=sheetCtx;if(!S)return;if(S.exed){const sc0=$('sheetC'),tp=sc0?sc0.scrollTop:0;openSheet(exEditHTML(S));const sc1=$('sheetC');if(sc1)sc1.scrollTop=tp;return}
  const w=initWk(S);syncVid(S);fixBw(S);autoDur(w);
  const v=S.v241=view(S,w),sc=$('sheetC'),top=sc&&S.lv241===v&&!$('sheet').hidden?sc.scrollTop:0;S.lv241=v;
  openSheet(v==='pick'?pickHTML(S,w):v==='run'?runHTML(S,w):v==='fin'?finHTML(S,w):planHTML(S,w));
  const sc2=$('sheetC');if(sc2)sc2.scrollTop=top;if(v==='pick')applyQ();tick();hsPush()}
function pickHTML(S,w){const src=S.src241||'cat',pt=S.pty241||(w.ex.length?tyOf(w.ex[w.ex.length-1]):(w.ty[0]||'s'));S.pty241=pt;
  const RT=Array.isArray(C.wk231r)?C.wk231r:[];
  let h=hd('💪 종목 고르기',w.ex.length?'plan':'')+`<div class="wk231">${steps(S,'pick')}`;
  if(S.rest241&&!S.e)h+=`<div class="mu rs241n">💾 쓰던 운동을 이어서 열었어요 · <u data-w231="fresh">새로 쓰기</u></div>`;
  h+=`<div class="tb241 src">${[['cat','직접 고르기'],['rt','📋 내 루틴'+(RT.length?' '+RT.length:'')],['last','↩ 지난 운동']].map(([k,t])=>`<span class="${src===k?'on':''}" data-w231="src" data-k="${k}">${t}</span>`).join('')}</div>`;
  if(src==='rt')h+=RT.length?RT.map(r=>`<div class="pk241" data-w231="rtload" data-n="${esc(r.n)}"><b>${esc(r.n)}</b><small>${esc((r.ex||[]).map(z=>z.n).join(' · '))}</small><u data-w231="rtdel" data-n="${esc(r.n)}" aria-label="${esc(r.n)} 루틴 지우기">×</u></div>`).join(''):'<div class="mu" style="padding:14px 4px">저장한 루틴이 없어요 · 계획 화면 맨 아래 <b>📋 루틴으로 저장</b>으로 만들어요</div>';
  else if(src==='last'){const L=sess231().slice(-8).reverse();h+=L.length?L.map((s,i)=>`<div class="pk241" data-w231="cp241" data-i="${i}"><b>${+s.k.slice(5,7)}월 ${+s.k.slice(8)}일</b><small>${esc((s.w.ex||[]).map(z=>z.n).join(' · ')||'—')}</small><span class="mu">${s.w.dur?s.w.dur+'분':''}</span></div>`).join(''):'<div class="mu" style="padding:14px 4px">아직 운동 기록이 없어요</div>'}
  else{
    h+=`<div class="tb241">${TYS.map(k=>`<span class="${pt===k?'on':''}" data-w231="pty" data-k="${k}">${TY[k][0]} ${TY[k][1]}</span>`).join('')}</div>`;
    h+=`<input id="q241" class="q241" type="search" placeholder="🔍 종목 찾기" value="${esc(S.q241||'')}" autocomplete="off" aria-label="종목 찾기">`;
    const L=cat(pt).map(z=>({...z}));w.ex.forEach(x=>{if(tyOf(x)===pt&&!L.some(z=>z.n===x.n))L.push({n:x.n})});
    const cnt={};sess231().forEach(s=>(s.w.ex||[]).forEach(x=>{cnt[x.n]=(cnt[x.n]||0)+1}));
    const ps=PARTS.filter(p=>L.some(z=>z.p===p)),pp=ps.includes(S.pp241)?S.pp241:'';
    if(pt==='s'&&ps.length)h+=`<div class="tb241 pt">${[['','전체'],...ps.map(p=>[p,p])].map(([k,t])=>`<span class="${pp===k?'on':''}" data-w231="pp" data-k="${k}">${t}</span>`).join('')}</div>`;
    h+=`<div class="pl241">${L.map(z=>{const on=w.ex.some(x=>x.n===z.n),bw=pt==='s'&&(z.bw!=null?!!z.bw:BWRE.test(z.n));
      return `<div class="pk241${on?' on':''}${pp&&z.p!==pp?' hid':''}" data-w231="exn" data-n="${esc(z.n)}" data-k="${pt}" data-q="${esc(z.n.toLowerCase())}"><i class="cb241">${on?'✓':''}</i><b>${esc(z.n)}</b>${bw?'<i class="bw241">맨몸</i>':''}${z.p?`<small>${esc(z.p)}</small>`:''}<span class="mu">${cnt[z.n]?cnt[z.n]+'번':''}</span></div>`}).join('')}
      <div class="pk241 qa241" data-w231="qadd" data-k="${pt}" hidden>＋ <b></b> 새 종목으로 추가</div></div>`;
    h+=S.newex===pt?`<div class="row231"><input id="wk231n" maxlength="20" placeholder="새 종목 이름" style="flex:1"><button type="button" class="btn sm" data-w231="newok" data-k="${pt}">추가</button></div>`:'';
    h+=`<div class="row231" style="justify-content:space-between"><span class="c231 add" data-w231="newex" data-k="${pt}">＋ 새 종목</span><u class="ed231" data-w231="exed" data-k="${pt}">✎ 종목 목록 편집</u></div>`}
  const n=w.ex.length;
  return h+`</div><div class="bar241"><button type="button" class="btn big" data-w231="v" data-k="plan"${n?'':' disabled'}>${n?`${n}개 운동 · 계획 정하기 ›`:'운동을 골라 주세요'}</button></div>`}
function applyQ(){const S=sheetCtx,q=((S&&S.q241)||'').trim().toLowerCase();let vis=0,same=false;
  document.querySelectorAll('#sheetC .pk241[data-q]').forEach(r=>{const h=!!q&&!r.dataset.q.includes(q);r.classList.toggle('qh',h);if(q&&r.dataset.q===q)same=true;if(!h&&!r.classList.contains('hid'))vis++});
  const a=document.querySelector('#sheetC .qa241');if(a){a.hidden=!q||same;const b=a.querySelector('b');if(b)b.textContent='“'+((S&&S.q241)||'').trim()+'”'}
  document.querySelectorAll('#sheetC .pk241.hid').forEach(r=>{if(q)r.classList.add('qs')});if(!q)document.querySelectorAll('#sheetC .pk241.qs').forEach(r=>r.classList.remove('qs'))}
function planCard(S,x,xi){const op=S.op241===xi,m=S.xm241===xi,pt=partOf(x.n),str=isStr(x),cur=RUN&&!S.e&&RUN.cx===x.n,dn=RUN&&!S.e&&exDone(x);
  let h=`<div class="pc241${op?' op':''}${dn?' dn':''}" data-rowid="x${xi}"><div class="pr241"><span class="hand fh" data-drag="row:x${xi}" data-dragmode="now" aria-label="${esc(x.n)} 끌어서 순서 바꾸기">⋮⋮</span><div class="nm241" data-w231="op" data-xi="${xi}"><div><b class="no241">${xi+1}</b> <b>${esc(x.n)}</b>${isBw(x)?' <i class="bw241">맨몸</i>':''}${pt?` <i class="pt241">${esc(pt)}</i>`:''}${cur?' <i class="pt241 cur">지금</i>':''}${dn?' <b class="g">✓</b>':''}</div><small>${esc(exLine(x))}</small></div><button type="button" class="mn241" data-w231="xm" data-xi="${xi}" aria-label="${esc(x.n)} 메뉴">⋮</button></div>`;
  if(m)h+=`<div class="chips231 xm241">${str?`<span class="c231${isBw(x)?' on':''}" data-w231="bw" data-xi="${xi}">${isBw(x)?'✓':'○'} 맨몸 운동 (중량 = 체중)</span>`:''}${str&&lastEx(x.n)?`<span class="c231" data-w231="same" data-xi="${xi}">↩ 지난번 그대로</span>`:''}<span class="c231" data-w231="ex" data-n="${esc(x.n)}">📊 분석</span><span class="c231" data-w231="rmx" data-xi="${xi}">✕ 빼기</span></div>`;
  if(op)h+=`<div class="dt241">${str?setTable(S,x,xi,false):exBlock(S,x,xi)}</div>`;
  return h+'</div>'}
function bwNote(S,x){if(!isBw(x))return '';const k=dayOfS(S),b=bwAt(k);
  return `<div class="mu bwn241">🏋 맨몸 = 그날 체중 ${b?`<b>${f1(b.kg)}kg</b>${b.k!==k?` (${+b.k.slice(5,7)}/${+b.k.slice(8)} 몸무게)`:''}`:'— 몸무게 기록이 없어 0kg으로 세요 (홈 → 몸무게 칸에 적으면 들어가요)'} · 조끼·덤벨을 들면 ＋추가 kg</div>`}
function setTable(S,x,xi,run){const bw=isBw(x),ci=run?curSet(x):-1,rt=x.rt||catRt(x.n)||restTarget(),nk=run&&bw&&!(x.s||[]).some(s=>+s.a),ps=!run&&(S.rsx241===xi||(x.s||[]).some(s=>s.rt));
  let h=`<div class="stb241${run?' run':''}${nk?' nokg':''}${ps?' ps':''}"><div class="sr241 hd"><span>세트</span><span>${bw?'＋추가 kg':'kg'}</span><span>회</span>${ps?'<span>휴식</span>':''}<span>${run?'완료':''}</span></div>`;
  h+=(x.s||[]).map((s,si)=>`<div class="sr241${si===ci?' cur':''}${s.ok?' ok':''}${s.u?' wu':''}"><button type="button" class="n241" data-w231="wu2" data-xi="${xi}" data-si="${si}" title="눌러서 워밍업 세트로 바꾸기" aria-label="${si+1}세트 워밍업 켜기·끄기">${s.u?'🔥':si+1}</button><span class="in241">${bw?`<input data-sv241="a" data-xi="${xi}" data-si="${si}" type="number" inputmode="decimal" step="any" min="0" value="${+s.a?f1(s.a):''}" placeholder="0" aria-label="${si+1}세트 추가 중량 kg">`:`<input data-sv241="w" data-xi="${xi}" data-si="${si}" type="number" inputmode="decimal" step="any" min="0" value="${f1(s.w||0)}" aria-label="${si+1}세트 무게 kg">`}</span><span class="in241"><input data-sv241="r" data-xi="${xi}" data-si="${si}" type="number" inputmode="numeric" min="0" value="${s.r||0}" aria-label="${si+1}세트 횟수"></span>${ps?`<button type="button" class="rt2241${s.rt?' on':''}" data-w231="srt2" data-xi="${xi}" data-si="${si}" aria-label="${si+1}세트 쉬는 시간 바꾸기">${mmss(restFor(x,si))}</button>`:''}${run?`<button type="button" class="ck241${s.ok?' on':''}" data-w231="sok" data-xi="${xi}" data-si="${si}" aria-label="${si+1}세트 완료">✓</button>`:`<button type="button" class="rm241" data-w231="rms2" data-xi="${xi}" data-si="${si}" aria-label="${si+1}세트 지우기">✕</button>`}</div>`).join('');
  h+=`<div class="sa241" data-w231="addset" data-xi="${xi}">＋ 세트 추가</div>${bwNote(S,x)}`;
  if(!run)h+=`<div class="row231 rr241"><span class="mu">⏱ 쉬는 시간</span>${RTCH.map(v=>`<span class="c231${rt===v?' on':''}" data-w231="xrt" data-xi="${xi}" data-v="${v}">${mmss(v)}</span>`).join('')}${RTCH.includes(rt)?'':`<span class="c231 on" data-w231="rti" data-xi="${xi}">${mmss(rt)}</span>`}${S.rti241===xi?`<span class="rti241"><input data-rti241="${xi}" type="number" inputmode="numeric" min="5" max="900" step="5" placeholder="45" aria-label="쉬는 시간 직접(초)">초 <button type="button" class="btn sm" data-w231="rtiok" data-xi="${xi}">확인</button></span>`:`<span class="c231 add" data-w231="rti" data-xi="${xi}">✎ 직접</span>`}<span class="c231 add${ps?' on':''}" data-w231="rsx" data-xi="${xi}">세트마다 다르게</span></div>`;
  return h+'</div>'}
function planHTML(S,w){const e0=S.e,sm=sumWk(w),ps=[...new Set(w.ex.map(x=>partOf(x.n)).filter(Boolean))];
  let h=hd(`💪 ${e0?'✎ 기록 고치기':'오늘 운동'}${S.t&&!e0&&S.t.rep&&S.t.rep.f==='x'?` <small class="mu">주 ${+S.t.rep.n||2}회</small>`:''}`,'')+`<div class="wk231">${steps(S,'plan')}`;
  if(S.rest241&&!e0)h+=`<div class="mu rs241n">💾 쓰던 운동을 이어서 열었어요 · <u data-w231="fresh">새로 쓰기</u></div>`;
  if(RUN&&!e0)h+=`<div class="tm241" data-w231="v" data-k="run"><span>▶ 운동 중</span><b data-t231="tot">0:00</b><span class="mu">진행 화면 ›</span></div>`;
  h+=`<div class="vc241"><div class="vt241"><span>총 볼륨</span><b id="vol241">${Math.round(sm.vol).toLocaleString()}<small> kg</small></b></div><div class="chips231 sm">${ps.map(p=>`<span class="c231">${esc(p)}</span>`).join('')}<span class="mu" id="sct241" style="margin-left:auto">${sm.st?'세트 '+sm.st+'개':''}</span></div></div>`;
  h+=runTop(w);
  h+=`<div class="lh241"><b>${w.ex.length}개 운동</b><span class="mu">⋮⋮ 끌어서 순서 · 이름 눌러 세트</span></div><div data-drop="reorder:wk241" class="pls241">${w.ex.map((x,xi)=>planCard(S,x,xi)).join('')}</div>`;
  h+=`<div class="pc241 add" data-w231="v" data-k="pick">＋ 운동 추가</div>`;
  if(w.ex.length&&!e0){h+=`<div class="row231"><span class="c231 add" data-w231="rtnew">📋 이 구성을 루틴으로 저장</span></div>`;
    if(S.rtn)h+=`<div class="row231"><input id="wk231rn" maxlength="24" placeholder="예: 하체 데이 · 인터벌 러닝" style="flex:1;border:1px solid var(--line);border-radius:10px;padding:6px 8px;background:transparent;color:inherit;font:inherit"><button type="button" class="btn sm" data-w231="rtsave">저장</button></div>`}
  h+=`</div><div class="bar241">`+(e0?`<button type="button" class="btn big" data-w231="v" data-k="fin">마무리 ›</button>`:`<button type="button" class="btn ghost" data-w231="v" data-k="fin" title="타이머 없이 바로 기록">✓ 기록만</button><button type="button" class="btn big" data-w231="v" data-k="run"${w.ex.length||RUN?'':' disabled'}>${RUN?'▶ 진행 화면으로':'▶ 운동 시작'}</button>`);
  return h+'</div>'}
function runHTML(S,w){if(!RUN.cx||!w.ex.some(x=>x.n===RUN.cx))RUN.cx=(w.ex.find(x=>!exDone(x))||w.ex[0]||{}).n||'';
  const ci=w.ex.findIndex(x=>x.n===RUN.cx),x=w.ex[ci];
  let h=`<div class="sh"><button type="button" class="bk241" data-w231="v" data-k="plan" aria-label="계획으로">‹</button><h3 class="rh241">▶ <b data-t231="tot">0:00</b></h3><button type="button" class="stat231" data-w231="stats" aria-label="지난 운동·통계 보기" title="지난 운동·통계">📊</button><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231">`;
  h+=`<div class="pb241">${w.ex.map((z,i)=>`<i class="${i===ci?'on':''}${exDone(z)?' ok':''}" data-w231="rgo" data-xi="${i}" title="${esc(z.n)}"></i>`).join('')}</div>`;
  if(!x)return h+`<div class="mu">종목이 없어요</div></div><div class="bar241"><button type="button" class="btn big" data-w231="v" data-k="pick">＋ 운동 추가</button></div>`;
  const str=isStr(x),reps=(x.s||[]).filter(s=>!s.u).reduce((a,s)=>a+(+s.r||0),0),vx=vol({ex:[x]});
  h+=`<div class="rt241"><b class="no241">${ci+1}</b> <b>${esc(x.n)}</b>${partOf(x.n)?` <i class="pt241">${esc(partOf(x.n))}</i>`:''}${isBw(x)?' <i class="bw241">맨몸</i>':''}</div>`;
  if(str)h+=`<div class="mu">종목 횟수 ${reps}회${vx?' · 볼륨 '+Math.round(vx).toLocaleString()+'kg':''}</div>`;
  h+=`<div class="chips231 rc241">${str?`<span class="c231" data-w231="rrt" data-xi="${ci}">⏱ 휴식 ${mmss(x.rt||catRt(x.n)||restTarget())}</span>${S.rti241===ci?`<span class="rti241"><input data-rti241="${ci}" type="number" inputmode="numeric" min="5" max="900" step="5" placeholder="45" aria-label="쉬는 시간 직접(초)">초 <button type="button" class="btn sm" data-w231="rtiok" data-xi="${ci}">확인</button></span>`:`<span class="c231 add" data-w231="rti" data-xi="${ci}">✎</span>`}`:''}${str&&lastEx(x.n)?`<span class="c231" data-w231="same" data-xi="${ci}">↩ 지난번</span>`:''}<span class="c231" data-w231="ex" data-n="${esc(x.n)}">📊 분석</span>${ci>0?`<span class="c231" data-w231="rgo" data-xi="${ci-1}">‹ 이전</span>`:''}${ci<w.ex.length-1?`<span class="c231" data-w231="rgo" data-xi="${ci+1}">다음 ›</span>`:''}</div>`;
  if(RUN.ph==='rest'&&RUN.rt)h+=`<div class="rs241"><span>휴식</span><b data-t231="rest">${mmss(Math.max(0,RUN.rt-(Date.now()-RUN.pt)/1000))}</b><span class="mu">/ ${mmss(RUN.rt)}</span><button type="button" class="btn ghost sm" data-w231="rskip">건너뛰기 ›</button></div>`;
  h+=str?setTable(S,x,ci,true):`<div class="dt241">${exBlock(S,x,ci)}</div>`;
  h+=`<div class="row231" style="justify-content:flex-end;margin-top:10px"><button type="button" class="btn ghost sm" data-w231="drop">타이머 취소</button><button type="button" class="btn ghost sm" data-w231="end">■ 운동 끝</button></div>`;
  const k=str?curSet(x):-1,nx=w.ex.findIndex((z,i)=>i!==ci&&!exDone(z));let big;
  if(str&&k>=0)big=`<button type="button" class="btn big" data-w231="sdone" data-xi="${ci}" data-si="${k}">${k+1}세트 완료</button>`;
  else if(!str&&!x.ok)big=`<button type="button" class="btn big" data-w231="xok" data-xi="${ci}">✓ ${esc(x.n)} 끝</button>`;
  else if(nx>=0)big=`<button type="button" class="btn big" data-w231="rgo" data-xi="${nx}">다음 · ${esc(w.ex[nx].n)} ›</button>`;
  else big=`<button type="button" class="btn big" data-w231="end">■ 운동 끝 · 마무리 ›</button>`;
  return h+`</div><div class="bar241"><button type="button" class="btn ghost" data-w231="v" data-k="plan" aria-label="계획 목록 보기">≡ 목록</button>${big}</div>`}
function finHTML(S,w){const e0=S.e,sm=sumWk(w),pv=sheetPreview()||{};
  let h=hd('💪 '+(e0?'✎ 마무리':'오늘 운동 마무리'),'plan')+`<div class="wk231">${steps(S,'fin')}`;
  h+=`<div class="sum231"><div><b>${hmTxt(+w.dur||0)}</b><small>운동 시간</small></div><div><b>${sm.st||'—'}</b><small>세트</small></div><div><b>${sm.vol?Math.round(sm.vol).toLocaleString()+'kg':'—'}</b><small>볼륨</small></div></div>`;
  const un=w.tm241?w.ex.reduce((a,x)=>a+(isStr(x)?(x.s||[]).filter(s=>!s.ok).length:0),0):0;
  if(un)h+=`<div class="hint231">✓ 완료 표시 안 한 세트가 ${un}개 있어요 <button type="button" class="btn sm ghost" data-w231="rmundone">기록에서 빼기</button></div>`;
  if(!e0)h+=whenHTML(S);
  h+=`<div class="lbl231">몇 분 했어요? <span>(1분 단위 · 숫자를 눌러 직접 입력)</span>${segMin(w)>0?(w.dm?(+w.dur!==segMin(w)?` <u class="ed231" data-w231="durauto">↻ 구간 합 ${segMin(w)}분으로</u>`:''):' <span>· 구간 합으로 자동</span>'):''}</div>
   <div class="row231"><span class="stp231"><button type="button" data-w231="dur" data-d="-1">−</button><span class="num231"><input id="wk231dur" type="number" inputmode="numeric" min="1" max="600" value="${w.dur||0}" aria-label="운동 시간(분)">분</span><button type="button" data-w231="dur" data-d="1">＋</button></span>${[5,10,30].map(d=>`<span class="c231" data-w231="dur" data-d="${d}">+${d}</span>`).join('')}</div>
   <div class="lbl231">얼마나 힘들었어요? <span>(1 아주 가볍게 ~ 7 한계)</span></div><div class="seg231 s7">${[1,2,3,4,5,6,7].map(i=>`<i class="${r7(w)===i?'on':''}" data-w231="rpe" data-k="${i}">${i}</i>`).join('')}</div>
   ${r7(w)?`<div class="mu" style="margin-top:3px">${RPE7[r7(w)][0]} ${r7(w)} · ${RPE7[r7(w)][1]}</div>`:''}
   <div class="chips231 mood231"><span class="mu">컨디션</span>${MOOD.map((m,i)=>`<span class="c231${w.mood===i+1?' on':''}" data-w231="wmood" data-k="${i+1}">${m}</span>`).join('')}</div>
   <label class="f" style="margin-top:8px">오늘 운동 메모<input id="sxNote" maxlength="200" value="${esc(S.note||'')}" placeholder="예: 무릎 약간 뻐근 · 다음엔 휴식을 더 길게"></label>`;
  const pts=[];if(pv.xp)pts.push(`<span class="good">XP +${pv.xp}</span>`);if(pv.gold)pts.push(`<span class="good">${gtx(pv.gold)}</span>`);if(pv.cond)pts.push(`<span class="${pv.cond>0?'good':'bad'}">${pv.cond>0?'+':'−'}${Math.abs(pv.cond)}</span>`);
  try{const L=(S.a&&window.ar2sOf183)?ar2sOf183(S.a):[];if(L.length&&pv.cond){L.filter(x=>x.a!==(S.area||pv.area||S.a.area)).forEach(x=>{const c=Math.round(pv.cond*x.p/100);if(c)pts.push(`<span class="${c>0?'good':'bad'}">＋ ${esc(areaNm(x.a))} ${c>0?'+':''}${c}</span>`)})}}catch(er){}
  h+=`<div class="prev" id="sxPrev">${pts.join('')||'<span class="muted">효과 없음</span>'}</div>`;
  if(S.t&&!S.a&&!e0){const cd=cardOf231();if(cd)h+=`<div class="hint231">🃏 이 할 일은 <b>${esc(cd.name)} 카드</b>에 이어져 있지 않아 점수가 할 일 기본이고 <b>보조 영역(마음 덤)이 안 붙어요</b>. <button type="button" class="btn sm" data-w231="linkcard">🃏 ${esc(cd.name)} 카드로 기록</button></div>`}
  h+=`</div><div class="bar241">`+(e0?`<button class="btn ghost sm" data-sheet="rm">되돌리기(지우기)</button><span style="flex:1"></span><button class="btn big" data-sheet="save">저장</button>`:`<button class="btn big" data-sheet="ok">✓ 운동 기록</button>`);
  return h+'</div>'}
function setRt241(x,v){x.rt=v;(x.s||[]).forEach(s=>delete s.rt);const ty=tyOf(x),it=catW(ty).find(z=>z.n===x.n);if(it)it.rt=v;else catW(ty).push({n:x.n,rt:v});save('config')}
function endRest(rs){const [a,b]=RUN.rsi||[];const x=RUN.wk.ex[a],s=x&&x.s&&x.s[b];if(s)s.rs=Math.round(rs);RUN.ph='set';RUN.pt=Date.now();RUN.al=0;delete RUN.rt;persist()}
function live(S,xi){const x=S.wk.ex[xi];if(!x)return;const c=document.querySelector(`#sheetC .pc241[data-rowid="x${xi}"] .nm241 small`);if(c)c.textContent=exLine(x);
  const sm=sumWk(S.wk),v=$('vol241');if(v)v.innerHTML=Math.round(sm.vol).toLocaleString()+'<small> kg</small>';const t=$('sct241');if(t)t.textContent=sm.st?'세트 '+sm.st+'개':''}
/* 폰 뒤로 단추: 운동 창이 열려 있으면 창만 닫음(쓰던 내용은 자동저장) */
let HS241=false;
function hsPush(){if(HS241)return;try{history.pushState({wk241:1},'');HS241=true}catch(e){}}
addEventListener('popstate',()=>{if(!HS241)return;HS241=false;const S=sheetCtx;if($('sheet').hidden&&!document.body.classList.contains('docked'))return;
  if(S&&isEx(S)&&!S.exed&&(S.lv241==='fin'||S.lv241==='run'||(S.lv241==='pick'&&S.wk&&S.wk.ex.length))){S.v241='plan';draw231();return}
  if(S&&S.exed){S.exed=null;draw231();return}
  closeSheet();if(S&&isEx(S)&&!S.e)toast('💾 쓰던 운동은 저장돼 있어요 · 운동을 다시 열면 이어져요')});
closeSheet=(function(prev){return function(){const S=sheetCtx;try{if(S&&isEx(S)&&!S.e&&S.wk)draftSave(S)}catch(e){}const r=prev.apply(this,arguments);if(HS241&&$('sheet').hidden){HS241=false;try{history.back()}catch(e){}}return r}})(closeSheet);

const redraw=()=>{try{sheetRead()}catch(e){}draw231()};
function ensureEx(w,n,ty){let x=w.ex.find(y=>y.n===n);if(!x){ty=ty||(isCard(n)?'c':'s');
  x=ty==='c'?{n,s:[],km:0,m:0,k:'c',ty}:ty==='s'?{n,s:[],ty}:{n,s:[],m:0,k:'m',ty};const r=catRt(n);if(r&&ty==='s')x.rt=r;if(ty==='s'&&bwDef(n))x.bw=1;w.ex.push(x)}return x}
function applyRest(S,w,xi,si,v){const x=w.ex[xi],sc=S.rsc||'set';if(!x||!x.s[si])return;v=Math.max(15,Math.min(900,Math.round(v)));
  if(sc==='set')x.s[si].rt=v;
  else if(sc==='after'){for(let i=si;i<x.s.length;i++)x.s[i].rt=v}
  else{x.rt=v;delete x.s[si].rt;const ty=tyOf(x),it=catW(ty).find(z=>z.n===x.n);if(it)it.rt=v;else catW(ty).push({n:x.n,rt:v});save('config')}}
function renameEx(ty,old,neu,hist){
  const it=catW(ty).find(z=>z.n===old);if(it)it.n=neu;
  if(hist){let n=0;Object.keys(DAYS).forEach(k=>{const d=DAYS[k];let ch=false;((d&&d.entries)||[]).forEach(e=>{if(e&&e.wk231)(e.wk231.ex||[]).forEach(x=>{if(x.n===old){x.n=neu;ch=true;n++}})});if(ch)save(k)});
    if(RUN)(RUN.wk.ex||[]).forEach(x=>{if(x.n===old)x.n=neu});if(RUN&&RUN.cx===old)RUN.cx=neu;toast('✎ 지난 기록 '+n+'개도 바꿨어요')}
  save('config')}
function cmd(b){
  const S=sheetCtx;if(!S)return;const w=initWk(S),c=b.dataset.w231,xi=+b.dataset.xi,x=w.ex[xi];{const en=$('wk231en');if(en)S.enval=en.value}
  if(c==='__'){}
  else if(c==='v'){const k=b.dataset.k;S.xm241=null;if(k==='run'&&!RUN){if(!w.ex.length){S.v241='pick'}else{RUN={t0:Date.now(),ph:'set',pt:Date.now(),cx:(w.ex.find(z=>!exDone(z))||w.ex[0]).n,wk:w,tid:S.t&&S.t.id||null,aid:S.a&&S.a.id||null};w.tm241=1;S.v241='run'}}else S.v241=k}
  else if(c==='src'){S.src241=b.dataset.k}
  else if(c==='pty'){S.pty241=b.dataset.k;S.newex=null}
  else if(c==='pp'){S.pp241=b.dataset.k}
  else if(c==='qadd'){const n=String(S.q241||'').trim().slice(0,20),ty=b.dataset.k;if(n){if(!catItem(ty,n)){catW(ty).push({n});save('config')}const z=ensureEx(w,n,ty);prefill(z);S.q241=''}}
  else if(c==='cp241'){const s=sess231().slice(-8).reverse()[+b.dataset.i];if(s){w.ex=cl(s.w.ex||[]).map(z=>{(z.s||[]).forEach(t=>{delete t.ok;delete t.d;delete t.rs});delete z.ok;if(z.seg)z.seg.forEach(g=>{g.km=0;delete g.pc;delete g.pm;delete g.hr});delete z.wt;return z});S.v241='plan';toast('↩ '+(+s.k.slice(5,7))+'월 '+(+s.k.slice(8))+'일 운동을 불러왔어요')}}
  else if(c==='op'){S.op241=S.op241===xi?null:xi;S.xm241=null}
  else if(c==='xm'){S.xm241=S.xm241===xi?null:xi}
  else if(c==='bw'){if(x){const on=!isBw(x);if(on){x.bw=1;(x.s||[]).forEach(s=>{s.a=0})}else{delete x.bw;delete x.bwk;(x.s||[]).forEach(s=>{s.w=+s.a||5;delete s.a})}
      const ty=tyOf(x),it=catW(ty).find(z=>z.n===x.n);if(it)it.bw=on?1:0;else catW(ty).push({n:x.n,bw:on?1:0});save('config');toast(on?'🏋 맨몸 운동 — 그날 체중이 중량으로 들어가요':'맨몸 운동을 껐어요');S.xm241=null}}
  else if(c==='wu2'){const z=x&&x.s[+b.dataset.si];if(z){if(z.u)delete z.u;else z.u=1}}
  else if(c==='rms2'){if(x)x.s.splice(+b.dataset.si,1)}
  else if(c==='xrt'||c==='rrt'){if(x){let v=+b.dataset.v;if(c==='rrt'){const cur=x.rt||catRt(x.n)||restTarget(),L=[...new Set([...RTCH,cur])].sort((a,b)=>a-b),i=L.indexOf(cur);v=L[(i+1)%L.length]}setRt241(x,v)}}
  else if(c==='rti'){S.rti241=S.rti241===xi?null:xi;setTimeout(()=>{const i=document.querySelector('[data-rti241]');if(i)i.focus()},30)}
  else if(c==='rtiok'){const i=document.querySelector(`[data-rti241="${xi}"]`),v=Math.round(+(i&&i.value));if(x&&v>=5&&v<=900){setRt241(x,v);S.rti241=null}else if(i&&i.value)toast('5초~900초 사이로 적어 주세요');else S.rti241=null}
  else if(c==='rsx'){if(S.rsx241===xi||(x&&(x.s||[]).some(s=>s.rt))){S.rsx241=null;if(x)(x.s||[]).forEach(s=>delete s.rt)}else S.rsx241=xi}
  else if(c==='srt2'){const si=+b.dataset.si,z=x&&x.s[si];if(z){const cur=restFor(x,si),i=RTCH.indexOf(cur);z.rt=RTCH[(i+1)%RTCH.length];if(z.rt===(x.rt||catRt(x.n)||restTarget()))delete z.rt}}
  else if(c==='sok'){const z=x&&x.s[+b.dataset.si];if(z){if(z.ok)delete z.ok;else z.ok=1}}
  else if(c==='sdone'){const si=+b.dataset.si,z=x&&x.s[si];if(z&&RUN){if(RUN.ph==='rest')endRest((Date.now()-RUN.pt)/1000);z.ok=1;z.d=Math.round((Date.now()-RUN.pt)/1000);RUN.cx=x.n;RUN.ph='rest';RUN.pt=Date.now();RUN.al=0;RUN.rt=restFor(x,si);RUN.rsi=[xi,si]}}
  else if(c==='rskip'){if(RUN&&RUN.ph==='rest')endRest((Date.now()-RUN.pt)/1000)}
  else if(c==='xok'){if(x){x.ok=1;if(RUN&&RUN.ph==='rest')endRest((Date.now()-RUN.pt)/1000)}}
  else if(c==='rgo'){if(x&&RUN)RUN.cx=x.n}
  else if(c==='rmundone'){w.ex.forEach(z=>{if(isStr(z))z.s=(z.s||[]).filter(s=>s.ok)});delete w.tm241;toast('완료 안 한 세트를 뺐어요')}
  else if(c==='fresh'){draftClear();S.wk=null;S.note='';S.rest241=0;S.v241='pick';initWk(S)}
  else if(c==='ty'){const k=b.dataset.k,i=w.ty.indexOf(k);if(i>=0){if(w.ty.length>1)w.ty.splice(i,1)}else w.ty.push(k)}
  else if(c==='dur'){w.dur=Math.max(1,Math.min(600,(+w.dur||0)+(+b.dataset.d)));w.dm=1}
  else if(c==='durauto'){delete w.dm;autoDur(w)}
  else if(c==='rpe'){w.r7=+b.dataset.k;delete w.rpe}
  else if(c==='exn'){const n=b.dataset.n,i=w.ex.findIndex(y=>y.n===n);S.op241=null;if(i>=0){if(RUN&&RUN.cx===n)RUN.cx=(w.ex[i?0:1]||{}).n||'';w.ex.splice(i,1)}else{prefill(ensureEx(w,n,b.dataset.k))}}
  else if(c==='newex'){S.newex=S.newex===b.dataset.k?null:b.dataset.k}
  else if(c==='newok'){const n=(($('wk231n')||{}).value||'').trim(),ty=b.dataset.k;if(n){if(!catItem(ty,n)){catW(ty).push({n});save('config')}prefill(ensureEx(w,n,ty))}S.newex=null}
  else if(c==='rmx'){const n=x&&x.n;w.ex.splice(xi,1);if(RUN&&RUN.cx===n)RUN.cx=(w.ex[0]||{}).n||'';S.sel=null;S.op241=null;S.xm241=null}
  else if(c==='sel'){S.sel=[xi,+b.dataset.si];if(RUN&&x)RUN.cx=x.n}
  else if(c==='addset'){const p=x.s[x.s.length-1]||(lastEx(x.n)||{s:[]}).s[0]||{w:isBw(x)?0:5,r:10};x.s.push({w:p.w||0,r:p.r||0,...(+p.a?{a:+p.a}:{})});S.sel=[xi,x.s.length-1]}
  else if(c==='same'){const l=lastEx(x.n);if(l)x.s=l.s.map(s=>({w:s.w,r:s.r,...(s.u?{u:1}:{}),...(+s.a?{a:+s.a}:{})}))}
  else if(c==='rmset'&&S.sel){const xx=w.ex[S.sel[0]];if(xx){xx.s.splice(S.sel[1],1)}S.sel=null}
  else if(c==='adj'){const k=b.dataset.k,d=+b.dataset.d;
    if(k==='rt'){localStorage.setItem(LS_REST,Math.max(15,Math.min(600,restTarget()+d)))}
    else if(k==='km'){x.km=Math.max(0,Math.round(((+x.km||0)+d*.5)*10)/10);pcSync(x,'km')}
    else if(k==='m'){x.m=Math.max(0,(+x.m||0)+d);pcSync(x,'m')}
    else if(k==='pgw'){if(x&&x.pg)x.pg.w=Math.max(1,(x.pg.w||1)+d)}
    else if(k==='pgi'){if(x&&x.pg)x.pg.i=Math.max(1,(x.pg.i||1)+d)}
    else if(k==='srt'){if(S.sel&&x)applyRest(S,w,xi,S.sel[1],restFor(x,S.sel[1])+d)}
    else if(k==='ert'){const ty=S.exed,it=catW(ty).find(z=>z.n===S.exedit);if(it){const v=Math.max(0,Math.min(900,(S.exrt!=null?S.exrt:(it.rt||0))+d));S.exrt=v<15?0:Math.max(15,v)}}
    else if(S.sel){const s=w.ex[S.sel[0]].s[S.sel[1]];if(s){if(k==='w')s.w=Math.max(0,Math.round(((+s.w||0)+d)*10)/10);else s.r=Math.max(0,(+s.r||0)+d)}}}
  else if(c==='start'){RUN={t0:Date.now(),ph:'idle',pt:Date.now(),cx:(w.ex[0]||{}).n||'',wk:w,tid:S.t&&S.t.id||null,aid:S.a&&S.a.id||null}}
  else if(c==='setgo'){if(!RUN)return;if(!RUN.cx){const n=(w.ex[0]||{}).n||'운동';ensureEx(w,n);RUN.cx=n}
    if(RUN.ph==='rest'){const l=lastSet();if(l)l.rs=Math.round((Date.now()-RUN.pt)/1000)}RUN.ph='set';RUN.pt=Date.now();RUN.al=0}
  else if(c==='setend'){if(!RUN)return;const x2=ensureEx(w,RUN.cx||'운동'),p=x2.s[x2.s.length-1]||(lastEx(x2.n)||{s:[]}).s[0]||{w:5,r:10};
    x2.s.push({w:p.w||0,r:p.r||0,d:Math.round((Date.now()-RUN.pt)/1000)});S.sel=[w.ex.indexOf(x2),x2.s.length-1];RUN.ph='rest';RUN.pt=Date.now();RUN.al=0}
  else if(c==='end'){if(!RUN)return;if(RUN.ph==='rest'){const l=lastSet();if(l)l.rs=Math.round((Date.now()-RUN.pt)/1000)}
    w.dur=Math.max(1,Math.round((Date.now()-RUN.t0)/60000));w.dm=1;const d=new Date(RUN.t0);w.st=pad(d.getHours())+':'+pad(d.getMinutes());RUN=null;S.v241='fin';toast('⏱ 운동 끝 · '+w.dur+'분')}
  else if(c==='drop'){RUN=null;S.v241='plan'}
  else if(c==='wmood'){const k=+b.dataset.k;w.mood=w.mood===k?0:k}
  else if(c==='linkcard'){const cd=cardOf231();if(cd){S.a=cd;if(S.t){S.t.aid=cd.id;try{saveTask(S.t)}catch(e){}}toast('🃏 운동 카드로 이어 기록해요 · 앞으로도 이 할 일은 같은 카드예요')}}
  else if(c==='rtnew'){S.rtn=!S.rtn}
  else if(c==='rtsave'){const n=(($('wk231rn')||{}).value||'').trim();if(n&&w.ex.length){if(!Array.isArray(C.wk231r))C.wk231r=[];
      const q={n,ty:w.ty.slice(),ex:w.ex.map(z=>{const o={n:z.n,ty:tyOf(z)};if(z.rt)o.rt=z.rt;if(z.k)o.k=z.k;o.s=(z.s||[]).map(t=>({w:t.w,r:t.r,...(t.u?{u:1}:{}),...(t.rt?{rt:t.rt}:{})}));if(z.seg)o.seg=z.seg.map(g=>({t:g.t,d:g.d}));if(z.pg)o.pg={n:z.pg.n};return o})},i=C.wk231r.findIndex(r=>r.n===n);
      if(i>=0)C.wk231r[i]=q;else C.wk231r.push(q);save('config');toast('📋 루틴 저장 · '+n)}S.rtn=false}
  else if(c==='rtload'){const q=(C.wk231r||[]).find(r=>r.n===b.dataset.n);if(q){w.ty=q.ty.slice();w.ex=q.ex.map(z=>{const o={n:z.n,ty:z.ty,s:(z.s||[]).map(t=>({...t}))};if(z.rt)o.rt=z.rt;if(z.k)o.k=z.k;if(z.k==='c'||z.k==='m'){o.km=0;o.m=0}
        if(z.seg){o.seg=z.seg.map(g=>({t:g.t,d:g.d,km:0}));syncSeg(o)}
        if(z.pg){const L=lastRun(z.pg.n),lp=L&&L.pg;let wv=1,iv2=1;if(lp){wv=lp.w||1;iv2=(lp.i||1)+1;if(iv2>3){iv2=1;wv++}}o.pg={n:z.pg.n,w:wv,i:iv2}}return o});S.sel=null;S.v241='plan';toast('📋 '+q.n+' 불러왔어요')}}
  else if(c==='rtdel'){const i=(C.wk231r||[]).findIndex(r=>r.n===b.dataset.n);if(i>=0){C.wk231r.splice(i,1);save('config')}}
  else if(c==='sgon'){if(x){x.seg=x.seg||[];if(!x.seg.length&&(+x.km||+x.m)){x.seg.push({t:'r',d:(+x.m||0)*60,km:+x.km||0})}}}
  else if(c==='sgty'){const g=x&&x.seg[+b.dataset.i];if(g)g.t=SGO[(SGO.indexOf(g.t)+1)%SGO.length]}
  else if(c==='sgrm'){if(x){x.seg.splice(+b.dataset.i,1);syncSeg(x)}}
  else if(c==='sgadd'){if(x){const t=b.dataset.k;x.seg.push(segNew(t));syncSeg(x)}}
  else if(c==='sgmk'){if(x){const iv=S.iv||{n:6,r:'4:00',z:'2:00'},n=Math.max(1,Math.min(30,Math.round(+iv.n)||1)),dr=parseT(iv.r)||180,dz=parseT(iv.z)||90;
      for(let i=0;i<n;i++){x.seg.push(segNew('r',dr));if((i<n-1||iv.e==='z')&&dz)x.seg.push(segNew('k',dz))}
      syncSeg(x)}}
  else if(c==='sgend'){S.iv=S.iv||{n:6,r:'4:00',z:'2:00'};S.iv.e=b.dataset.k==='z'?'z':'r'}
  else if(c==='sgls'){if(x){const L=parseIvList(((S.iv||{}).l)||'');if(!L.length){toast('시간을 적어 주세요 · 예: 1:30 2:00 ×8 1:30')}else{L.forEach((d,i)=>x.seg.push(segNew(i%2?'k':'r',d)));syncSeg(x);toast(`🏃 ${L.length}구간을 만들었어요 · 줄마다 눌러서 고칠 수 있어요`)}}}
  else if(c==='sgone'){if(x){const sg=x.seg,lr=[...sg].reverse().find(g=>g.t==='r'),lk=[...sg].reverse().find(g=>g.t==='k'),iv=S.iv||{};
      const dr=(lr&&lr.d)||parseT(iv.r)||180,dz=(lk&&lk.d)||parseT(iv.z)||90,last=sg[sg.length-1];
      if(last&&last.t==='r')sg.push(segNew('k',dz));else if(last&&last.t==='c'){}
      const ci=sg.length&&sg[sg.length-1].t==='c'?sg.length-1:sg.length;sg.splice(ci,0,segNew('r',dr));syncSeg(x)}}
  else if(c==='sgpaste'){S.paste=S.paste===xi?null:xi}
  else if(c==='sgpok'){const L=parseLaps(($('wk231paste')||{}).value);if(L.length&&x){x.seg=L;syncSeg(x);S.paste=null;toast('📋 '+L.length+'구간을 넣었어요 · 종류는 눌러서 바꿀 수 있어요')}else toast('읽을 수 있는 줄이 없어요 · 시간 거리 페이스 순서로 적어 주세요')}
  else if(c==='sgwt'){S.wtx=S.wtx===xi?null:xi}
  else if(c==='pgfree'){if(x)delete x.pg}
  else if(c==='pgnew'){S.pgnew=S.pgnew===xi?null:xi}
  else if(c==='pgsave'){const n=(($('wk231pn')||{}).value||'').trim();if(n&&x&&x.seg){if(!Array.isArray(C.wk231p))C.wk231p=[];const q={n,segs:x.seg.map(g=>({t:g.t,d:g.d}))},i=C.wk231p.findIndex(z=>z.n===n);if(i>=0)C.wk231p[i]=q;else C.wk231p.push(q);x.pg=x.pg&&x.pg.n===n?x.pg:{n,w:1,i:1};save('config');toast('💾 프로그램 저장 · '+n)}S.pgnew=null}
  else if(c==='pgsel'){const q=progs().find(z=>z.n===b.dataset.n);if(q&&x){const L=lastRun(q.n),lp=L&&L.pg;let wv=1,iv2=1;if(lp){wv=lp.w||1;iv2=(lp.i||1)+1;if(iv2>3){iv2=1;wv++}}
      x.pg={n:q.n,w:wv,i:iv2};x.seg=q.segs.map(g=>({t:g.t,d:g.d,km:0}));syncSeg(x)}}
  else if(c==='pgcopy'){const L=lastRun(x&&x.pg?x.pg.n:null);if(L&&x){x.seg=L.seg.map(g=>({t:g.t,d:g.d,km:0}));syncSeg(x);toast('↩ 지난 구간 '+x.seg.length+'개를 복사했어요 · 거리·페이스를 적어 주세요')}else toast('복사할 지난 러닝 구간이 없어요')}
  else if(c==='wu'){if(S.sel&&x){const z=x.s[S.sel[1]];if(z){if(z.u)delete z.u;else z.u=1}}}
  else if(c==='srt'){if(S.sel&&x)applyRest(S,w,xi,S.sel[1],+b.dataset.v)}
  else if(c==='rsc'){S.rsc=b.dataset.k}
  else if(c==='exed'){S.exed=b.dataset.k;S.enval=null;S.exedit=null;S.exadd=false;S.exp=null;S.exrt=null}
  else if(c==='exback'){S.exed=null;S.enval=null;S.exedit=null;S.exadd=false}
  else if(c==='exadd'){S.exadd=!S.exadd;S.enval=null;S.exedit=null;S.exp=null}
  else if(c==='expart'){S.exp=b.dataset.k}
  else if(c==='exaddok'){const n=(($('wk231en')||{}).value||'').trim(),ty=S.exed;if(n&&!catItem(ty,n)){catW(ty).push({n,...(S.exp?{p:S.exp}:{})});save('config')}S.exadd=false;S.exp=null;S.enval=null}
  else if(c==='exedit'){S.exedit=b.dataset.n;S.enval=null;S.exadd=false;S.exp=null;S.exrt=null}
  else if(c==='exdel'){const ty=S.exed,L=catW(ty),i=L.findIndex(z=>z.n===b.dataset.n);if(i>=0){L.splice(i,1);save('config')}if(S.exedit===b.dataset.n)S.exedit=null}
  else if(c==='exok'){const ty=S.exed,old=S.exedit,it=catW(ty).find(z=>z.n===old);if(it){const n=(($('wk231en')||{}).value||'').trim()||old;
      if(S.exp!=null){if(S.exp)it.p=S.exp;else delete it.p}if(S.exrt!=null){if(S.exrt)it.rt=S.exrt;else delete it.rt}
      if(n!==old&&!catItem(ty,n))renameEx(ty,old,n,b.dataset.h==='1');else save('config')}S.exedit=null;S.exp=null;S.exrt=null;S.enval=null}
  syncTy(w);autoDur(w);persist();redraw();draftSave(S)}
function tick(){
  const now=Date.now();
  if(RUN){const T=document.querySelector('[data-t231="tot"]'),P=document.querySelector('[data-t231="ph"]');
    if(T)T.textContent=mmss((now-RUN.t0)/1000);if(P)P.textContent=mmss((now-RUN.pt)/1000);
    if(RUN.ph==='rest'&&RUN.rt){const el=(now-RUN.pt)/1000,R=document.querySelector('[data-t231="rest"]');if(R)R.textContent=mmss(Math.max(0,RUN.rt-el));
      if(el>=RUN.rt){const tg=RUN.rt;endRest(tg);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{toast('⏱ 휴식 '+mmss(tg)+' 끝 · 다음 세트!')}catch(e){}RUN.rd=1}}
    if(RUN.rd){const S=sheetCtx,a=document.activeElement;if(!(S&&isEx(S)&&!$('sheet').hidden))RUN.rd=0;else if(!(a&&a.closest&&a.closest('#sheetC input,#sheetC textarea'))){RUN.rd=0;draw231()}}
    if(RUN.ph==='rest'&&!RUN.al&&!RUN.rt){const x=(RUN.wk.ex||[]).find(y=>y.n===RUN.cx),tg=restFor(x,x?x.s.length-1:-1);if((now-RUN.pt)/1000>=tg){RUN.al=1;persist();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{toast('⏱ 휴식 '+mmss(tg)+' 지났어요 · 다음 세트!')}catch(e){}}}}
  pill()}
function pill(){let p=document.getElementById('wkpill231');
  const open=!!(window.sheetCtx&&isEx(sheetCtx)&&!$('sheet').hidden);
  if(!RUN||open){if(p)p.hidden=true;return}
  if(!p){p=document.createElement('button');p.id='wkpill231';p.type='button';p.addEventListener('click',()=>{const a=(C.actions||[]).find(x=>x.id===RUN.aid)||(C.actions||[]).find(isExAct),t=RUN.tid&&typeof TASKS!=='undefined'&&TASKS[RUN.tid];sheetCtx=null;openDoneSheet(t?{t,a}:{a})});document.body.appendChild(p)}
  p.hidden=false;const rest=RUN.ph==='rest',set=RUN.ph==='set';p.textContent=`💪 ${mmss((Date.now()-RUN.t0)/1000)}${set?' · 세트 '+mmss((Date.now()-RUN.pt)/1000):rest?' · 휴식 '+mmss((Date.now()-RUN.pt)/1000):''}`}
setInterval(()=>{try{tick()}catch(e){}},1000);

/* ---------- 연결: 완료 창 · 저장 ---------- */
drawDoneSheet=(function(prev){return function(){const S=sheetCtx;if(S&&isEx(S)){try{return draw231()}catch(e){console.error(e)}}return prev.apply(this,arguments)}})(drawDoneSheet);
completeTask=(function(prev){return function(t,ctx){ctx=ctx||{};if(!ctx.direct&&isExTask(t)&&!(t.aid&&(C.actions||[]).find(x=>x.id===t.aid&&(x.opts||[]).length))){if(typeof guard==='function'&&!guard())return;if(t.status!==0&&!t.rep){toast('이미 끝낸 할 일이에요');return}
    openDoneSheet({t,a:t.aid&&(C.actions||[]).find(x=>x.id===t.aid),...ctx});return}return prev.apply(this,arguments)}})(completeTask);
const clean=w=>{const o=cl(w);o.ex=(o.ex||[]).filter(x=>(x.s&&x.s.length)||x.km||x.m||true);delete o.tot;delete o.tm241;o.ex.forEach(x=>{if(!x.seg&&x.wt&&+x.wt.pc>0){x.wt.km=+x.km||0;if(!x.wt.km)delete x.wt.km}delete x.ok;(x.s||[]).forEach(s=>delete s.ok)});return o};
sheetOK=(function(prev){return function(){const S=sheetCtx;let w=null;if(S&&isEx(S)&&!S.e){w=initWk(S);fixBw(S);syncVid(S)}
  window.__wk231P=w?{w:clean(w),run:RUN}:null;try{return prev.apply(this,arguments)}finally{window.__wk231P=null;if(w&&window.__wk231S)draftClear();try{afterOK231()}catch(er){console.error(er)};if(w&&RUN&&RUN.wk===w){RUN=null;persist()}}}})(sheetOK);
finishCtx=(function(prev){return function(e,ctx,src){const r=prev.apply(this,arguments);const P=window.__wk231P;
  if(P&&e&&e.type!=='bad'){e.wk231=P.w;if(+P.w.dur>0){e.dur=+P.w.dur;if(P.w.st)e.st=P.w.st};try{const pr=prCheck(e,P.w);if(pr.length)e.wk231.pr=pr;window.__wk231S={e,prs:pr}}catch(er){window.__wk231S={e,prs:[]}}}return r}})(finishCtx);
sheetSave=(function(prev){return function(){const S=sheetCtx;if(S&&S.e&&isEx(S)){initWk(S);fixBw(S)}window.__wk231E=(S&&S.e&&isEx(S))?clean(initWk(S)):null;try{return prev.apply(this,arguments)}finally{window.__wk231E=null}}})(sheetSave);
replaceEntry=(function(prev){return function(date,old,neu){const W=window.__wk231E;if(W){neu.wk231=W;if(+W.dur>0)neu.dur=+W.dur}else if(old&&old.wk231&&neu&&neu.wk231==null)neu.wk231=old.wk231;return prev.apply(this,arguments)}})(replaceEntry);

/* ---------- 오늘 운동 메모 · 끝난 뒤 요약 (DAYS[k].wkm231={t:글,c:1~5}) ---------- */
normDay=(function(prev){return function(k,raw){const d=prev.apply(this,arguments);
  try{const m=raw&&raw.wkm231;if(m&&typeof m==='object')d.wkm231={t:String(m.t||'').slice(0,600),c:Math.max(0,Math.min(5,+m.c||0))}}catch(e){}return d}})(normDay);
const MOOD=['😫','😕','🙂','😄','🔥'];let MEMO=null;
function prCheck(e,w){const out=[];(w.ex||[]).forEach(x=>{if(tyOf(x)!=='s'||isCard(x.n))return;const ws=(x.s||[]).filter(z=>!z.u);if(!ws.length)return;
    const best=ws.slice().sort((a,c)=>e1rm(+c.w||0,+c.r||0)-e1rm(+a.w||0,+a.r||0))[0],mine=e1rm(+best.w||0,+best.r||0);if(!(mine>0))return;
    let prev=0,seen=false;exHist(x.n).forEach(h=>{if(h.e===e||(h.e&&e&&h.e.id===e.id))return;seen=true;(h.x.s||[]).filter(z=>!z.u).forEach(z=>{prev=Math.max(prev,e1rm(+z.w||0,+z.r||0))})});
    if(seen&&mine>prev)out.push(x.n+' '+f1(best.w)+'kg×'+best.r)});return out}
function afterOK231(){const Q=window.__wk231S;window.__wk231S=null;if(!Q)return;
  try{const w=Q.e.wk231||{};toast('🎉 운동 기록 · '+hmTxt(+w.dur||0)+(sets(w)?' · '+sets(w)+'세트':'')+(Q.prs&&Q.prs.length?' · 🏅 PR '+Q.prs.join(', '):''))}catch(er){}
  return;
  const E=Q.e,k=Object.keys(DAYS).find(k=>((DAYS[k]&&DAYS[k].entries)||[]).some(x=>x===E||(E.id&&x.id===E.id)));if(!k)return;Q.id=(DAYS[k].entries.find(x=>x===E||(E.id&&x.id===E.id))||E).id;setTimeout(()=>{MEMO=null;sumSheet(k,Q)},450)}
function sumSheet(k,Q){window.__wk231Q=Q||null;
  const L=dayS231(k),d=dayOf(k),m=d.wkm231||{},M=MEMO&&MEMO.k===k?MEMO:(MEMO={k,t:m.t||'',c:m.c||0});
  const mine=Q?L.find(x=>x.e.id===Q.id):null,tm=L.reduce((a,x)=>a+minOf(x),0),st=L.reduce((a,x)=>a+(x.w?sets(x.w):0),0),vl=L.reduce((a,x)=>a+(x.w?vol(x.w):0),0);
  const dt=new Date(toUTC(k));sheetCtx=null;
  openSheet(`<div class="sh"><h3>${Q?'🎉 운동 끝!':'📝 운동 메모'} <small class="mu">${+k.slice(5,7)}월 ${+k.slice(8)}일 (${'일월화수목금토'[dt.getUTCDay()]})</small></h3><button class="x" data-w231="memoskip" aria-label="닫기">×</button></div><div class="wk231">
   <div class="sum231"><div><b>${tm?hmTxt(tm):'—'}</b><small>오늘 운동 시간</small></div><div><b>${st||'—'}</b><small>세트</small></div><div><b>${vl?(vl>=1000?f1(vl/1000)+'톤':Math.round(vl)+'kg'):'—'}</b><small>볼륨</small></div></div>
   ${Q&&Q.prs&&Q.prs.length?`<div class="chips231 sm">${Q.prs.map(x=>`<span class="c231">🏅 PR ${esc(x)}</span>`).join('')}</div>`:''}
   <div class="lbl231">오늘 컨디션</div><div class="chips231">${MOOD.map((e,i)=>`<span class="c231${M.c===i+1?' on':''}" data-w231="mood" data-k="${i+1}">${e}</span>`).join('')}</div>
   <div class="lbl231">오늘 운동 메모 <span>(오늘 한 운동 전체에 하나)</span></div><textarea id="wk231memo" maxlength="600" rows="4" placeholder="예: 스쿼트 마지막 세트 무릎이 뻐근 · 다음엔 휴식을 더 길게">${esc(M.t)}</textarea>
   <div class="row231" style="justify-content:flex-end;margin-top:10px"><button type="button" class="btn ghost sm" data-w231="memoskip">${Q?'건너뛰기':'닫기'}</button><button type="button" class="btn" data-w231="memosave">저장하고 닫기</button></div></div>`)}
function memoBlock(k){const m=DAYS[k]&&DAYS[k].wkm231;
  if(m&&(m.t||m.c))return `<div class="sd231"><div class="h"><b>📝 오늘 운동 메모</b><small class="mu">${m.c?MOOD[m.c-1]:''}</small><button type="button" class="linkbtn" data-w231="memo" data-k="${k}">✎</button></div>${m.t?`<div class="mu" style="white-space:pre-wrap;margin-top:4px">${esc(m.t)}</div>`:''}</div>`;
  return ''}

/* ---------- 달력 · 통계 칸 ---------- */
ui.wk231m=ui.wk231m||'w';
function wkStart(k){return window.wkStart190?wkStart190(k):addDays(k,-((new Date(toUTC(k)).getUTCDay()+6)%7))}
function monthKeys(ym){const [Y,M]=ym.split('-').map(Number),n=new Date(Date.UTC(Y,M,0)).getUTCDate();return Array.from({length:n},(_,i)=>`${ym}-${pad(i+1)}`)}
function addMonth(ym,d){const [Y,M]=ym.split('-').map(Number),x=new Date(Date.UTC(Y,M-1+d,1));return x.getUTCFullYear()+'-'+pad(x.getUTCMonth()+1)}
function agg(ks){const A={days:0,n:0,min:0,vol:0,sets:0,rs:[],rpe:[],ty:{s:0,c:0,y:0,o:0},ex:{}};
  ks.forEach(k=>{const L=dayS231(k);if(!L.length)return;A.days++;L.forEach(s=>{A.n++;A.min+=minOf(s);if(!s.w){A.ty.o++;return}
    A.vol+=vol(s.w);A.sets+=sets(s.w);rests(s.w).forEach(r=>A.rs.push(r));if(r7(s.w))A.rpe.push(r7(s.w));(s.w.ty||[]).forEach(t=>A.ty[t]=(A.ty[t]||0)+1);
    (s.w.ex||[]).forEach(x=>{const o=A.ex[x.n]||(A.ex[x.n]={n:x.n,c:0,best:null});o.c++;(x.s||[]).forEach(z=>{if(z.u)return;const v=e1rm(+z.w||0,+z.r||0);if(!o.best||v>o.best.v)o.best={v,w:+z.w||0,r:+z.r||0,k}});if(x.km&&(!o.best||x.km>o.best.v))o.best={v:+x.km,km:+x.km,m:+x.m||0,k}})})});
  return A}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function dl(a,b,u,fmt){const d=a-b;if(!b&&!a)return '';fmt=fmt||(v=>String(Math.round(v)));return `<span class="${d>0?'g':d<0?'w':'mu'}">${d>0?'▲':d<0?'▼':'→'} ${d?(d>0?'+':'−')+fmt(Math.abs(d))+u:'그대로'}</span>`}
function tyIcons(L){const t=new Set();L.forEach(s=>{if(!s.w)t.add('x');else(s.w.ty||[]).forEach(k=>t.add(k))});return [...new Set([...t].map(k=>k==='x'?'💪':TY[k][0]))].slice(0,3).join('')}
/* v13.162: 🏃 러닝 페이스 추세 — 구간(seg)·워치 전체값(wt)에서 회차별 평균 페이스·거리를 뽑아 선 그래프(위=빠름) */
function runPts231(){const o=[];sess231().forEach(s=>{let d=0,km=0,rd=0,rk=0,n=0;(s.w.ex||[]).forEach(x=>{
    if(x.seg&&x.seg.length){const t=segTot(x);if(t.km>0&&t.d>0){d+=t.d;km+=t.km;rd+=t.rd;rk+=t.rk;n++}}
    else if(x.wt&&+x.wt.km>0&&+x.wt.pc>0){d+=x.wt.km*x.wt.pc;km+=+x.wt.km;rd+=x.wt.km*x.wt.pc;rk+=+x.wt.km;n++}});
  if(n&&km>0){const p=rk>0&&rd>0?rd/rk:d/km;if(p>0&&isFinite(p))o.push({k:s.k,p,km,d})}});
  return o}
function runTrend231(){const A=runPts231();if(A.length<2)return '';const R=A.slice(-12),W=320,H=130,L=40,Rt=10,T=12,pw=W-L-Rt,ph=68;
  const ps=R.map(r=>r.p),mn=Math.min(...ps),mx=Math.max(...ps),sp=Math.max(20,mx-mn),lo=mn-sp*.12,hi=mx+sp*.12,kmx=Math.max(...R.map(r=>r.km),.1);
  const X=i=>L+(R.length>1?pw*i/(R.length-1):pw/2),Y=p=>T+(p-lo)/(hi-lo)*ph;
  const line=R.map((r,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(r.p).toFixed(1)).join(' ');
  const bw=Math.max(5,Math.min(16,pw/R.length*.5));
  const bars=R.map((r,i)=>{const h=Math.max(2,r.km/kmx*20);return `<rect x="${(X(i)-bw/2).toFixed(1)}" y="${(112-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="var(--line)"/>`}).join('');
  const dots=R.map((r,i)=>{const last=i===R.length-1;return `<g data-w231="day" data-k="${r.k}" style="cursor:pointer"><title>${r.k.slice(5).replace('-','.')} · ${fmtP(r.p)} · ${f1(r.km)}km</title><circle cx="${X(i).toFixed(1)}" cy="${Y(r.p).toFixed(1)}" r="16" fill="transparent"/><circle cx="${X(i).toFixed(1)}" cy="${Y(r.p).toFixed(1)}" r="${last?5.5:3.8}" fill="${last?'var(--accent)':'var(--panel,#fff)'}" stroke="var(--accent)" stroke-width="2"/></g>`}).join('');
  const f=R[0],l=R[R.length-1],df=f.p-l.p,best=R.reduce((a,b)=>b.p<a.p?b:a),md=r=>r.k.slice(5).replace('-','.');
  const msg=Math.abs(df)<3?'처음과 비슷해요':`${R.length-1}회 전보다 <span class="${df>0?'g':'w'}">${df>0?'▲ 빨라졌어요':'▼ 느려졌어요'} ${mmss(Math.abs(df))}</span>`;
  return `<div class="lbl231">🏃 러닝 페이스 <span>(최근 ${R.length}회 · 위쪽이 빨라요)</span></div>
   <div class="rt231a"><div class="big231">${fmtP(l.p)}<small> /km</small></div><div class="mu">${msg}</div></div>
   <svg class="rtg231" viewBox="0 0 ${W} ${H}" role="img" aria-label="러닝 회차별 평균 페이스 추세">
    <line x1="${L}" y1="${Y(mn).toFixed(1)}" x2="${W-Rt}" y2="${Y(mn).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 4"/><line x1="${L}" y1="${Y(mx).toFixed(1)}" x2="${W-Rt}" y2="${Y(mx).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 4"/>
    <text x="${L-6}" y="${(Y(mn)+3.5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--muted)">${fmtP(mn)}</text><text x="${L-6}" y="${(Y(mx)+3.5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--muted)">${fmtP(mx)}</text>
    ${bars}<path d="${line}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${dots}
    <text x="${L}" y="${H-3}" font-size="10.5" fill="var(--muted)">${md(f)}</text><text x="${W-Rt}" y="${H-3}" text-anchor="end" font-size="10.5" fill="var(--muted)">${md(l)}</text></svg>
   <div class="chips231 sm"><span class="c231">🏁 최고 ${fmtP(best.p)} <small class="mu">${md(best)}</small></span><span class="c231">📏 최근 ${f1(l.km)}km</span><span class="c231">↔ 평균 ${f1(avg(R.map(r=>r.km)))}km</span></div>
   <div class="mu" style="font-size:11px;margin-top:3px">아래 막대는 그날 거리 · 점을 누르면 그날 기록</div>`}
function panel(){
  const today=dateKey();ui.wk231ym=ui.wk231ym||today.slice(0,7);const ym=ui.wk231ym,ks=monthKeys(ym),mode=ui.wk231m;
  const first=(new Date(toUTC(ks[0])).getUTCDay()+6)%7;
  let cells='';for(let i=0;i<first;i++)cells+='<i class="d231 e"></i>';
  ks.forEach(k=>{const L=dayS231(k),min=L.reduce((a,s)=>a+minOf(s),0);
    cells+=`<button type="button" class="d231${L.length?' has':''}${k===today?' td':''}${k>today?' fu':''}" data-w231="day" data-k="${k}"><i>${+k.slice(8)}</i>${L.length?`<span>${tyIcons(L)}</span><small>${min?min+'′':'✓'}${(DAYS[k]&&DAYS[k].wkm231)||L.some(x=>x.e.note)?' 📝':''}</small>`:''}</button>`});
  const cur=ym===today.slice(0,7),anchor=cur?today:ks[ks.length-1];
  const pk=mode==='w'?Array.from({length:7},(_,i)=>addDays(wkStart(anchor),i)):ks;
  const pp=mode==='w'?pk.map(k=>addDays(k,-7)):monthKeys(addMonth(ym,-1));
  const A=agg(pk),B=agg(pp),lab=mode==='w'?(cur?'이번 주':'그 달 마지막 주'):(cur?'이번 달':ym.slice(5).replace(/^0/,'')+'월');
  const tot=A.ty.s+A.ty.c+A.ty.y+A.ty.o,col={s:'#5b63d6',c:'#7fc8a9',y:'#f0c27b',o:'#b9bdd6'};
  const bars=(mode==='w'?Array.from({length:8},(_,i)=>{const s=addDays(wkStart(anchor),-7*(7-i));return agg(Array.from({length:7},(_,j)=>addDays(s,j))).days}):Array.from({length:6},(_,i)=>agg(monthKeys(addMonth(ym,-(5-i)))).days));
  const bm=Math.max(1,...bars);
  const exs=Object.values(A.ex).sort((a,b)=>b.c-a.c).slice(0,5);
  const link=linkLines(pk,pp);
  return `<div class="panel" id="wk231"><div class="ptitle"><h2>💪 운동 기록</h2><span class="row" style="gap:4px"><button type="button" class="chipbtn" data-w231="mode" data-k="w" aria-pressed="${mode==='w'}">주간</button><button type="button" class="chipbtn" data-w231="mode" data-k="m" aria-pressed="${mode==='m'}">월간</button></span></div>${window.note234?window.note234():''}
   <div class="mnav231"><button type="button" data-w231="mo" data-d="-1" aria-label="이전 달">‹</button><b>${ym.slice(0,4)}년 ${+ym.slice(5)}월</b><button type="button" data-w231="mo" data-d="1" aria-label="다음 달">›</button>${cur?'':'<button type="button" class="linkbtn" data-w231="mo" data-d="0">이번 달</button>'}<span class="mu" style="margin-left:auto">${agg(ks).days}일 · 눌러서 상세</span></div>
   <div class="wd231">${['월','화','수','목','금','토','일'].map(x=>`<i>${x}</i>`).join('')}</div><div class="cal231">${cells}</div>
   <div class="lbl231">${lab} <span>${pk[0].slice(5).replace('-','.')}~${pk[pk.length-1].slice(5).replace('-','.')}</span></div>
   <div class="row231" style="align-items:flex-end;gap:14px"><div><div class="big231">${A.days}<small>${mode==='w'?' / '+(weeklyGoal()||7)+'일':'일'}</small></div><div class="mu">운동한 날 ${dl(A.days,B.days,'일')}</div></div>
    <div class="bars231">${bars.map((v,i)=>`<i class="${i===bars.length-1?'cur':''}" style="height:${Math.max(8,v/bm*100)}%" title="${v}일"></i>`).join('')}</div></div>
   <div class="chips231 sm"><span class="c231">⏱ ${A.min?hmTxt(A.min):'—'} ${A.min||B.min?dl(A.min,B.min,'분'):''}</span>${A.vol?`<span class="c231">🏋 ${A.vol>=1000?f1(A.vol/1000)+'톤':Math.round(A.vol)+'kg'} ${B.vol?dl(A.vol,B.vol,'%',v=>Math.round(v/B.vol*100)):''}</span>`:''}${A.sets?`<span class="c231">세트 ${A.sets}</span>`:''}${A.rs.length?`<span class="c231">😮‍💨 휴식 평균 ${mmss(avg(A.rs))}</span>`:''}${A.rpe.length?`<span class="c231">${RPE7[Math.round(avg(A.rpe))][0]} 강도 ${f1(avg(A.rpe))}/7</span>`:''}</div>
   ${tot?`<div class="lbl231">종류 비율</div><div class="rb231">${['s','c','y','o'].filter(k=>A.ty[k]).map(k=>`<i style="flex:${A.ty[k]};background:${col[k]}"></i>`).join('')}</div><div class="mu" style="margin-top:3px">${['s','c','y','o'].filter(k=>A.ty[k]).map(k=>`${TY[k][0]} ${TY[k][1]} ${A.ty[k]}`).join(' · ')}</div>`:''}
   ${runTrend231()}
   ${exs.length?`<div class="lbl231">내 종목 <span>(눌러서 자세히)</span></div>${exs.map(x=>`<div class="li231" data-w231="ex" data-n="${esc(x.n)}"><span>${esc(x.n)}</span>${prTag(x.n)}<div class="r"><b>${x.best?(x.best.km?x.best.km+'km':f1(x.best.w)+'kg × '+x.best.r):'—'}</b><small>${x.c}번 · 최고 ${x.best?x.best.k.slice(5).replace('-','.'):''}</small></div></div>`).join('')}`:`<div class="mu" style="margin-top:8px">${A.n?'종목·세트는 운동 기록 창에서 적으면 여기에 모여요':'운동하면 여기에 달력과 통계가 쌓여요'}</div>`}
   ${link?`<div class="lk231"><b>🔗 몸 기록과 이어서 보기</b>${link}</div>`:''}</div>`}
const weeklyGoal=()=>{const t=Object.values(typeof TASKS!=='undefined'?TASKS:{}).find(x=>x&&isExTask(x)&&x.rep&&x.rep.f==='x'&&x.status!==2);return t?+t.rep.n||0:0};
function prTag(n){const h=exHist(n);if(h.length<2)return '';const L=h[h.length-1],v=x=>Math.max(0,...(x.x.s||[]).filter(z=>!z.u).map(z=>e1rm(+z.w||0,+z.r||0)),+x.x.km||0);const mx=Math.max(...h.slice(0,-1).map(v));return v(L)>mx&&v(L)>0&&L.k>=addDays(dateKey(),-14)?'<span class="pr231">🏅 PR</span>':''}
function linkLines(pk,pp){const out=[];
  const S=sess231();if(S.length){const wk=new Map();Object.keys(DAYS).forEach(k=>{const n=dayS231(k).length?1:0;if(n){const s=wkStart(k);wk.set(s,(wk.get(s)||0)+1)}});
    const hi=[],lo=[];const t=dateKey();for(let i=1;i<=10;i++){const s=addDays(wkStart(t),-7*i),e=addDays(s,6);if(typeof weightAvg7!=='function')break;const a=weightAvg7(e),b=weightAvg7(addDays(s,-1));if(a==null||b==null)continue;((wk.get(s)||0)>=2?hi:lo).push(a-b)}
    if(hi.length>=2&&lo.length>=2)out.push(`⚖ 운동 2번 이상 한 주 7일 평균 <b>${avg(hi)>0?'+':''}${f1(avg(hi))}kg</b> · 0~1번 한 주 <b>${avg(lo)>0?'+':''}${f1(avg(lo))}kg</b>`)}
  if(typeof slMin102==='function'){const a=[],b=[];for(let i=1;i<=60;i++){const k=addDays(dateKey(),-i),n=DAYS[addDays(k,1)],s=n&&n.sl102,m=s?slMin102(s):null;if(m==null)continue;(dayS231(k).length?a:b).push(m)}
    if(a.length>=3&&b.length>=3)out.push(`🛏 운동한 날 밤 평균 잠 <b>${hmTxt(Math.round(avg(a)))}</b> (안 한 날 ${hmTxt(Math.round(avg(b)))})`)}
  return out.length?'<div style="font-size:12.5px;line-height:1.7;margin-top:4px">'+out.join('<br>')+'</div>':''}
function renderWk(){const v=document.querySelector('[data-view="body"]');if(!v||curView()!=='body')return;const h=panel();let el=$('wk231');
  if(!el){const a=$('tr192')||$('bg191');if(a)a.insertAdjacentHTML('afterend',h);else{const b=$('wStats')&&$('wStats').closest('.panel');if(b)b.insertAdjacentHTML('beforebegin',h);else v.insertAdjacentHTML('afterbegin',h)}}
  else if(el.dataset.h!==h){el.outerHTML=h}
  el=$('wk231');if(el)el.dataset.h=h}
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{renderWk()}catch(e){console.error(e)}return r}})(renderBody67);

/* ---------- 날짜 상세 · 종목 상세 ---------- */
const scoreLine=e=>{const P=[];if(e.xp)P.push('XP +'+e.xp);if(e.cond&&e.area)P.push(esc(areaNm(e.area))+' '+(e.cond>0?'+':'')+e.cond);
  (Array.isArray(e.ar2s)?e.ar2s:[]).forEach(x=>{if(x&&x.a&&x.a!==e.area&&e.cond){const c=Math.round(e.cond*(+x.p||0)/100);if(c)P.push(esc(areaNm(x.a))+' '+(c>0?'+':'')+c+' <small>(덤)</small>')}});
  return P.length?`<div class="mu" style="margin-top:4px">점수 ${P.join(' · ')}</div>`:''};
function exDetail(x){
  if(x.seg&&x.seg.length){const t=segTot(x);let n=0;
    return `<div class="dx231"><div class="dh"><span class="lnk231" data-w231="ex" data-n="${esc(x.n)}">${esc(x.n)} ›</span>${x.pg?`<small class="mu">${esc(x.pg.n)} ${x.pg.w||1}주 ${x.pg.i||1}회</small>`:''}</div>
     <div class="mu">${Math.round(t.km*100)/100}km · ${hmTxt(Math.round(t.d/60))} · 평균 ${fmtP(t.p)}${t.rk>0?' · 러닝만 '+fmtP(t.rp):''}${x.wt&&x.wt.km?` · ⌚ ${x.wt.km}km${x.wt.pc?' '+fmtP(x.wt.pc):''}${x.wt.hr?' ♥'+x.wt.hr:''}${x.wt.cad?' '+x.wt.cad+'spm':''}`:''}</div>
     ${x.seg.map(g=>{if(g.t==='r')n++;const run=g.t==='r';return `<div class="sgr231 ${run?'r':'lite'}"><span>${run?'🏃 러닝 '+n:g.t==='k'?'🚶 걷기':SGT[g.t]}</span><span>${mmss(g.d||0)}</span>${run?`<span>${g.km?Math.round(g.km*100)/100+'km':'—'}</span><span>${fmtP(segP(g))}</span><span>${g.hr?'♥'+g.hr:''}</span>`:''}</div>`}).join('')}</div>`}
  const tm=(x.s||[]).reduce((a,z)=>a+(+z.d||0)+(+z.rs||0),0);
  if(x.km||x.m)return `<div class="dx231"><div class="dh"><span class="lnk231" data-w231="ex" data-n="${esc(x.n)}">${esc(x.n)} ›</span></div><div class="mu">${x.km?f1(x.km)+'km · ':''}${x.m||0}분</div></div>`;
  return `<div class="dx231"><div class="dh"><span class="lnk231" data-w231="ex" data-n="${esc(x.n)}">${esc(x.n)} ›</span>${(x.s||[]).length?`<small class="mu">${x.s.filter(z=>!z.u).length}세트${tm?' · '+mmss(tm):''}</small>`:''}</div>
   ${x.bw&&x.bwk?`<small class="mu">맨몸 · 체중 ${f1(x.bwk)}kg</small>`:''}<div class="sets231">${(x.s||[]).map(z=>`<span class="st231 ro${z.u?' wu':''}">${z.u?'🔥 ':''}${x.bw?'맨몸'+(+z.a?'+'+f1(z.a):''):f1(z.w||0)}×${z.r||0}${z.rs?`<i>휴${mmss(z.rs)}</i>`:''}</span>`).join('')||'<span class="mu">세트 기록 없음</span>'}</div></div>`}
function sessHtml(s){const e=s.e,w=s.w;
  if(!w)return `<div class="sd231"><div class="h"><b>💪 ${esc(e.name||'운동')}</b><small class="mu">${e.t||''}${e.dur?' · '+e.dur+'분':''}</small><button type="button" class="linkbtn" data-w231="edit" data-k="${s.k}" data-id="${e.id}">✎ 고치기</button></div>${e.note?`<div class="mu">📝 ${esc(e.note)}</div>`:'<div class="mu">자세한 기록 없음 · 한 줄 기록이에요</div>'}${scoreLine(e)}</div>`;
  const sm=sumWk(w);
  return `<div class="sd231"><div class="h"><b>${(w.ty||[]).map(k=>TY[k][0]+' '+TY[k][1]).join(' · ')}</b><small class="mu">${w.st||e.t||''}${w.dur?' · '+hmTxt(+w.dur):''}${r7(w)?' · '+RPE7[r7(w)][0]+' 강도 '+r7(w)+'/7':''}${w.mood?' · '+MOOD[w.mood-1]:''}</small><button type="button" class="linkbtn" data-w231="edit" data-k="${s.k}" data-id="${e.id}">✎ 고치기</button></div>
   ${(w.pr&&w.pr.length)?`<div class="chips231 sm" style="margin-top:4px">${w.pr.map(x=>`<span class="c231">🏅 PR ${esc(x)}</span>`).join('')}</div>`:''}
   ${(w.ex||[]).map(exDetail).join('')}
   <div class="mu" style="margin-top:6px">${sm.st?`세트 ${sm.st}개`:''}${sm.vol?` · 볼륨 ${Math.round(sm.vol).toLocaleString()}kg`:''}${sm.rs?` · 휴식 평균 ${mmss(sm.ra)}`:''}</div>${e.note?`<div class="memo231">📝 ${esc(e.note)}</div>`:''}${scoreLine(e)}</div>`}
function daySheet(k){const L=dayS231(k),d=new Date(toUTC(k));sheetCtx=null;
  openSheet(`<div class="sh"><h3>💪 ${+k.slice(5,7)}월 ${+k.slice(8)}일 (${'일월화수목금토'[d.getUTCDay()]})</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231">${L.length?L.map(sessHtml).join(''):'<div class="mu" style="padding:8px 0">이날은 운동 기록이 없어요.</div>'}${L.length>1?`<div class="mu">하루 ${L.length}번 · 합계 ${hmTxt(L.reduce((a,s)=>a+minOf(s),0))}</div>`:''}${memoBlock(k)}</div>`)}
function exSheet(n){const H=exHist(n).slice(-12);sheetCtx=null;if(H.some(h=>h.x.bw))return exSheetBw(n,H);
  const pts=H.map(h=>({k:h.k,v:h.x.km?+h.x.km:Math.max(0,...(h.x.s||[]).filter(z=>!z.u).map(z=>+z.w||0)),r:h.x}));const mx=Math.max(1,...pts.map(p=>p.v)),mn=Math.min(...pts.map(p=>p.v));
  const W=300,Hh=90,xs=i=>pts.length>1?10+i*(W-20)/(pts.length-1):W/2,ys=v=>mx===mn?45:Hh-12-(v-mn)/(mx-mn)*(Hh-30);
  const svg=pts.length?`<svg viewBox="0 0 ${W} ${Hh}" width="100%"><polyline fill="none" stroke="#5b63d6" stroke-width="2.5" points="${pts.map((p,i)=>xs(i)+','+ys(p.v)).join(' ')}"/>${pts.map((p,i)=>`<circle cx="${xs(i)}" cy="${ys(p.v)}" r="3.5" fill="#5b63d6"/>`).join('')}<text x="2" y="12" font-size="10" fill="#8a8fa8">${f1(mx)}${pts[0].r.km?'km':'kg'}</text></svg>`:'';
  openSheet(`<div class="sh"><h3>‹ ${esc(n)} ${prTag(n)}</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231"><div class="mu">${pts[0]&&pts[0].r.km?'거리':'최고 중량'} 추세 (최근 ${pts.length}번)</div>${svg||'<div class="mu">아직 기록이 없어요</div>'}
   <div class="lbl231">최근 기록</div>${H.slice().reverse().slice(0,6).map(h=>`<div class="li231" data-w231="day" data-k="${h.k}"><span>${h.k.slice(5).replace('-','.')}</span><div class="r"><b>${h.x.km?f1(h.x.km)+'km · '+(h.x.m||0)+'분':(h.x.s||[]).map(z=>f1(z.w||0)+'×'+(z.r||0)).join(' · ')||'—'}</b><small>${(h.x.s||[]).length?h.x.s.length+'세트':''}</small></div></div>`).join('')}</div>`)}
addEventListener('change',ev=>{const t=ev.target;if(!t||t.id!=='wk231dur')return;const S=sheetCtx;if(!S)return;const w=initWk(S);w.dur=Math.max(1,Math.min(600,Math.round(+t.value)||1));w.dm=1;t.value=w.dur});
addEventListener('change',ev=>{const t=ev.target;if(!t||!t.dataset||!t.dataset.nv)return;const S=sheetCtx;if(!S||!S.wk)return;const w=S.wk,xi=+t.dataset.xi,x=w.ex[xi];if(!x)return;const k=t.dataset.nv;let v=parseFloat(String(t.value).replace(',','.'));if(!(v>=0))v=0;
  if(k==='w'||k==='r'){const z=S.sel&&S.sel[0]===xi?x.s[S.sel[1]]:null;if(z){z[k]=k==='w'?Math.round(v*10)/10:Math.round(v);t.value=z[k];const c=document.querySelector(`[data-w231=sel][data-xi="${xi}"][data-si="${S.sel[1]}"]`);if(c)c.outerHTML=setChip(x,xi,S.sel[1],true)}}
  else if(k==='km'){x.km=Math.round(v*100)/100;t.value=x.km;if(pcSync(x,'km'))draw231()}else if(k==='m'){x.m=Math.round(v);t.value=x.m;if(pcSync(x,'m'))draw231()}});
addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-w231]');if(!b)return;ev.preventDefault();ev.stopPropagation();
  const c=b.dataset.w231;
  if(c==='stats'){const S=sheetCtx;try{sheetRead()}catch(er){}const keep=!!(S&&S.wk&&!S.e);if(keep)draftSave(S);HS241=false;closeSheet();sheetCtx=null;location.hash='body';setTimeout(()=>{try{renderWk()}catch(er){}const el=$('wk231');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},450);if(keep)toast('📊 쓰던 운동은 저장돼 있어요 · 운동 ○를 누르면 이어서 열려요');return}
  if(c==='memo'){MEMO=null;sumSheet(b.dataset.k);return}
  if(c==='mood'){if(MEMO){MEMO.t=($('wk231memo')||{}).value||MEMO.t;MEMO.c=MEMO.c===+b.dataset.k?0:+b.dataset.k;sumSheet(MEMO.k,window.__wk231Q)}return}
  if(c==='memoskip'){MEMO=null;closeSheet();return}
  if(c==='memosave'){if(MEMO){const t=(($('wk231memo')||{}).value||'').trim(),d=dayOf(MEMO.k);if(t||MEMO.c)d.wkm231={t,c:MEMO.c};else delete d.wkm231;save(MEMO.k);const k=MEMO.k;MEMO=null;closeSheet();toast(t||d.wkm231?'📝 오늘 운동 메모 저장':'메모를 지웠어요');try{renderWk()}catch(er){}}return}
  if(c==='mode'){ui.wk231m=b.dataset.k;renderWk();return}
  if(c==='mo'){const d=+b.dataset.d;ui.wk231ym=d?addMonth(ui.wk231ym||dateKey().slice(0,7),d):dateKey().slice(0,7);renderWk();return}
  if(c==='day'){daySheet(b.dataset.k);return}
  if(c==='ex'){const S=sheetCtx;window.__wk241ret=(S&&isEx(S)&&S.wk)?S:null;if(window.__wk241ret){try{sheetRead()}catch(er){}draftSave(S)}exSheet(b.dataset.n);if(window.__wk241ret){const h=document.querySelector('#sheetC .sh');if(h)h.insertAdjacentHTML('afterbegin','<button type="button" class="bk241" data-w231="back241" aria-label="운동 창으로">‹</button>')}return}
  if(c==='back241'){const R=window.__wk241ret;window.__wk241ret=null;if(R){sheetCtx=R;draw231()}return}
  if(c==='edit'){closeSheet();setTimeout(()=>{sheetCtx=null;openDoneSheet({edit:{date:b.dataset.k,id:b.dataset.id}})},60);return}
  cmd(b)},true);

/* 맨몸 종목 분석: 최고 횟수(선) + 그날 체중(점선) — 체중에 따라 횟수가 어떻게 달라지는지 (v13.178) */
function exSheetBw(n,H){const pts=H.map(h=>({k:h.k,v:Math.max(0,...(h.x.s||[]).filter(z=>!z.u).map(z=>+z.r||0)),b:+h.x.bwk||0,t:(h.x.s||[]).filter(z=>!z.u).reduce((a,z)=>a+(+z.r||0),0),x:h.x}));
  const W=300,Hh=110,xs=i=>pts.length>1?14+i*(W-28)/(pts.length-1):W/2,mx=Math.max(1,...pts.map(p=>p.v)),mn=Math.min(...pts.map(p=>p.v)),ys=v=>mx===mn?50:Hh-16-(v-mn)/(mx-mn)*(Hh-36);
  const B=pts.filter(p=>p.b),bx=B.length?Math.max(...B.map(p=>p.b)):0,bn=B.length?Math.min(...B.map(p=>p.b)):0,yb=v=>bx===bn?Hh-26:Hh-16-(v-bn)/(bx-bn)*(Hh-36);
  const svg=pts.length?`<svg viewBox="0 0 ${W} ${Hh}" width="100%" class="bwg241">${B.length>1?`<polyline fill="none" stroke="#9aa0b8" stroke-width="1.6" stroke-dasharray="4 3" points="${pts.map((p,i)=>p.b?xs(i)+','+yb(p.b):'').filter(Boolean).join(' ')}"/>`:''}<polyline fill="none" stroke="#5b63d6" stroke-width="2.5" points="${pts.map((p,i)=>xs(i)+','+ys(p.v)).join(' ')}"/>${pts.map((p,i)=>`<circle cx="${xs(i)}" cy="${ys(p.v)}" r="3.5" fill="#5b63d6"/><text x="${xs(i)}" y="${ys(p.v)-7}" font-size="10" text-anchor="middle" fill="#5b63d6">${p.v}</text>`).join('')}${B.length?`<text x="${W-2}" y="${Hh-2}" font-size="10" text-anchor="end" fill="#8a8fa8">┄ 체중 ${f1(bn)}~${f1(bx)}kg</text>`:''}</svg>`:'';
  openSheet(`<div class="sh"><h3>${esc(n)} <small class="mu">맨몸</small></h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231"><div class="mu">● 한 세트 최고 횟수 · ┄ 그날 체중 (최근 ${pts.length}번)</div>${svg||'<div class="mu">아직 기록이 없어요</div>'}
   <div class="lbl231">최근 기록</div>${pts.slice().reverse().slice(0,8).map(p=>`<div class="li231" data-w231="day" data-k="${p.k}"><span>${p.k.slice(5).replace('-','.')}</span><div class="r"><b>${(p.x.s||[]).filter(z=>!z.u).map(z=>(z.r||0)+(+z.a?'(+'+f1(z.a)+')':'')).join(' · ')||'—'}회</b><small>${p.b?'체중 '+f1(p.b)+'kg · ':''}합계 ${p.t}회</small></div></div>`).join('')}</div>`)}
addEventListener('input',ev=>{const t=ev.target;if(!t)return;const S=sheetCtx;
  if(t.id==='q241'){if(S){S.q241=t.value;applyQ()}return}
  if(!S||!S.wk||!isEx(S))return;
  if(t.dataset&&t.dataset.sv241){const xi=+t.dataset.xi,x=S.wk.ex[xi],s=x&&x.s&&x.s[+t.dataset.si];if(!s)return;let v=parseFloat(String(t.value).replace(',','.'));if(!(v>=0))v=0;const k=t.dataset.sv241;
    if(k==='r')s.r=Math.round(v);else if(k==='w')s.w=Math.round(v*10)/10;else{s.a=Math.round(v*10)/10;s.w=Math.round(((+x.bwk||0)+s.a)*10)/10}live(S,xi)}
  else if(t.dataset&&t.dataset.nv){const x=S.wk.ex[+t.dataset.xi];let v=parseFloat(String(t.value).replace(',','.'));if(x&&v>=0){if(t.dataset.nv==='km')x.km=Math.round(v*100)/100;else if(t.dataset.nv==='m')x.m=Math.round(v)}}
  else if(t.id==='wk231dur'){const v=Math.round(+t.value);if(v>=1){S.wk.dur=Math.min(600,v);S.wk.dm=1}}
  else if(t.id!=='sxNote')return;
  draftSave(S)},true);
document.addEventListener('keydown',ev=>{const t=ev.target;if(ev.key==='Enter'&&t&&t.dataset&&t.dataset.rti241!=null&&!ev.isComposing){ev.preventDefault();ev.stopPropagation();const b=document.querySelector(`[data-w231=rtiok][data-xi="${t.dataset.rti241}"]`);if(b)b.click();return}if(ev.key==='Enter'&&t&&t.id==='q241'&&!ev.isComposing&&ev.keyCode!==229){ev.preventDefault();const a=[...document.querySelectorAll('#sheetC .pk241[data-q]')].find(r=>getComputedStyle(r).display!=='none')||document.querySelector('#sheetC .qa241:not([hidden])');if(a)a.click()}},true);
dndEnd=(function(prev){return function(x,y){
  const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='wk241'){const id=String(DND.id||'');dndAbort();const S=sheetCtx;if(!S||!S.wk)return;const L=S.wk.ex,i0=+id.slice(1);if(!L[i0])return;
    const bt=d.before?L[+String(d.before).slice(1)]:null,it=L.splice(i0,1)[0];let i=bt?L.indexOf(bt):L.length;if(i<0)i=L.length;L.splice(i,0,it);S.op241=null;S.xm241=null;draftSave(S);draw231();return}
  return prev.apply(this,arguments)}})(dndEnd);

/* ---------- 종목 편집: 끌어서 순서 ---------- */
dndEnd=(function(prev){return function(x,y){
  const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='ex231'){const id=DND.id;dndAbort();const S=sheetCtx;if(!S||!S.exed)return;
    const L=catW(S.exed),i0=L.findIndex(z=>z.n===id);if(i0<0)return;const it=L.splice(i0,1)[0];let i=d.before?L.findIndex(z=>z.n===d.before):L.length;if(i<0)i=L.length;L.splice(i,0,it);
    save('config');draw231();return}
  return prev.apply(this,arguments)}})(dndEnd);

dndEnd=(function(prev){return function(x,y){
  const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='sg231'){const id=DND.id;dndAbort();const S=sheetCtx;if(!S||!S.wk)return;const ex=S.wk.ex[S.sgx];if(!ex||!ex.seg)return;
    const i0=ex.seg.findIndex(g=>g.id===id);if(i0<0)return;const it=ex.seg.splice(i0,1)[0];let i=d.before?ex.seg.findIndex(g=>g.id===d.before):ex.seg.length;if(i<0)i=ex.seg.length;ex.seg.splice(i,0,it);draw231();return}
  return prev.apply(this,arguments)}})(dndEnd);

/* ---------- 모양 ---------- */
const st=document.createElement('style');st.id='css231';st.textContent=`
.wk231{display:grid;gap:2px}.lbl231{font-size:11.5px;color:var(--muted);margin:10px 0 5px}.lbl231 span{font-size:11px}
.chips231{display:flex;flex-wrap:wrap;gap:6px}.c231{font-size:13px;padding:6px 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel,transparent);cursor:pointer;user-select:none}
.c231.on{border:1.5px solid var(--accent);color:var(--accent);font-weight:700}.c231.add{border-style:dashed;color:var(--muted)}.chips231.sm .c231{font-size:12px;padding:3px 9px;cursor:default}
.row231{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}.row231 .mu,.mu{color:var(--muted);font-size:11.5px}
.stp231{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:12px;overflow:hidden}.stp231 button{width:30px;border:0;background:transparent;font-size:17px;color:var(--accent);padding:3px 0;cursor:pointer}.stp231 span{min-width:48px;text-align:center;font-weight:700;font-size:13.5px}
.seg231{display:flex;flex:1;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:12.5px;min-width:200px}.seg231 i{font-style:normal;flex:1;text-align:center;padding:7px 0;cursor:pointer}.seg231 i.on{background:var(--panel2,#eee);color:var(--accent);font-weight:700}
.ex231{border:1px solid var(--line);border-radius:12px;padding:9px;margin-top:8px}.ex231 .h{display:flex;align-items:center;gap:8px;font-size:13.5px;flex-wrap:wrap}.ex231 .h small{font-size:11.5px}.ex231 .h u{color:var(--accent);cursor:pointer}.ex231 .x{margin-left:auto;border:0;background:transparent;color:var(--muted);font-size:16px;cursor:pointer}
.sets231{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}.st231{font-size:12.5px;border:1px solid var(--line);border-radius:9px;padding:4px 8px;cursor:pointer}.st231 i{font-style:normal;color:var(--muted);font-size:10.5px;margin-left:5px}.st231.on{border:1.5px solid var(--accent);font-weight:700}.st231.add{border-style:dashed;color:var(--muted)}
.tm231{margin:4px 0 2px;padding:8px;border:1px dashed var(--line);border-radius:12px}.tm231.on{border:1.5px solid var(--accent)}
.clk231{display:flex;align-items:baseline;gap:8px;justify-content:center}.clk231 b{font-size:28px;font-variant-numeric:tabular-nums}.clk231 b+span+b{font-size:22px;color:var(--accent)}
.big231{width:100%;margin-top:8px;padding:12px}
.mnav231{display:flex;align-items:center;gap:8px;margin:2px 0 6px}.mnav231 button:not(.linkbtn){border:1px solid var(--line);background:transparent;border-radius:10px;width:30px;height:28px;font-size:16px;cursor:pointer;color:var(--ink)}
.wd231,.cal231{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.wd231 i{font-style:normal;text-align:center;font-size:11px;color:var(--muted)}
.d231{min-height:52px;border:1px solid var(--line);border-radius:10px;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:3px 0;font-size:11px;color:var(--ink);cursor:pointer;font-family:inherit}.d231.e{border:0}.d231 i{font-style:normal;color:var(--muted);font-size:10.5px}
.d231 span{font-size:13px;line-height:1.1}.d231 small{font-size:10px;color:var(--muted)}.d231.has{background:var(--panel2,#eef);border-color:var(--accent)}.d231.td{box-shadow:inset 0 0 0 1.5px var(--ink)}.d231.fu{opacity:.45}
.big231{font-size:26px;font-weight:800}.big231 small{font-size:14px;font-weight:600}.g{color:var(--good);font-weight:700}.w{color:var(--bad);font-weight:700}
.bars231{display:flex;align-items:flex-end;gap:5px;height:46px;flex:1}.bars231 i{flex:1;background:var(--line);border-radius:4px 4px 0 0}.bars231 i.cur{background:var(--accent)}
.rt231a .big231{line-height:1.1}.rt231a{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.rtg231{display:block;width:100%;max-width:520px;height:auto;margin:4px 0 2px}.rtg231 text{font-family:inherit}
.rb231{display:flex;height:10px;border-radius:6px;overflow:hidden}.rb231 i{display:block}
.li231{display:flex;align-items:center;gap:8px;padding:8px 2px;border-top:1px solid var(--line);font-size:13.5px;cursor:pointer}.li231 .r{margin-left:auto;text-align:right}.li231 small{display:block;color:var(--muted);font-size:11.5px}
.pr231{font-size:10.5px;background:#fff3dc;color:#b86e10;border-radius:999px;padding:1px 6px;font-weight:700}
.lk231{margin-top:10px;padding:9px 11px;border-radius:12px;background:var(--panel2,#eef);font-size:12.5px}
.sd231{border:1px solid var(--line);border-radius:12px;padding:9px;margin-bottom:8px}.sd231 .h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13.5px}.sd231 .h .linkbtn{margin-left:auto}
#wkpill231{position:fixed;left:12px;bottom:84px;z-index:60;border:1.5px solid var(--accent);background:var(--panel,#fff);color:var(--ink);border-radius:999px;padding:7px 13px;font-size:13px;font-weight:700;box-shadow:0 4px 14px #0003;font-variant-numeric:tabular-nums;cursor:pointer}`;
st.textContent+=`
.num231{display:inline-flex;align-items:center;min-width:70px;justify-content:center;font-weight:700;gap:2px}.num231 input{width:46px;border:0;background:transparent;text-align:right;font:inherit;font-weight:700;color:inherit;padding:4px 0;-moz-appearance:textfield}.num231 input::-webkit-outer-spin-button,.num231 input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.seg231.s7{width:100%;flex:none;min-width:0}.sub231{margin-top:8px;padding:6px 8px 8px;border-radius:12px;background:var(--panel2,#f4f5fb)}.ed231{float:right;font-size:11.5px;color:var(--accent);cursor:pointer;text-decoration:none}
.st231.wu{background:#fff7e6;border-color:#f0c27b}.rt231{margin-top:6px}.rt231 .c231{font-size:12px;padding:4px 9px}
.exl231{border:1px solid var(--line);border-radius:12px;padding:2px 8px}.exr231{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line)}.exr231:first-child{border-top:0}.exr231 .hand{cursor:grab;color:var(--muted);touch-action:none}
.pop231{margin-top:8px;padding:9px;border:1.5px solid var(--accent);border-radius:12px}.pop231 input{border:1px solid var(--line);border-radius:10px;padding:6px 8px;background:transparent;color:inherit;font:inherit}
.sum231{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.sum231>div{background:var(--panel2,#f4f5fb);border-radius:10px;text-align:center;padding:7px 0}.sum231 b{display:block;font-size:16px}.sum231 small{color:var(--muted);font-size:11px}
#sheetC textarea#wk231memo{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;padding:8px;background:transparent;color:inherit;font:inherit;resize:vertical}`;
st.textContent+=`
.sg231{grid-template-columns:14px 66px 1fr 1fr 1.2fr .8fr 18px!important;gap:3px!important}.sg231.run{padding:3px 3px 3px 0;margin-top:5px;border-left:3px solid #2f9e6b;background:rgba(47,158,107,.07);border-radius:8px}.sg231.run .k231{font-weight:800}
.sg231.lite{grid-template-columns:14px 66px 1fr 18px!important;margin-top:3px;opacity:.82;border-left:2px dashed var(--line);padding-left:3px}.sg231.lite input{padding:2px 4px;font-size:12px;background:transparent}
.sgh231{cursor:grab;color:var(--muted);touch-action:none;font-size:12px}.sg231.hd{border:0;background:transparent;font-size:10.5px;color:var(--muted);margin-top:8px}.sg231.hd span{text-align:center}
.rsum231{margin:8px 0 2px;padding:9px 11px;border-radius:12px;background:rgba(47,158,107,.1);border:1px solid rgba(47,158,107,.35);font-size:13px;line-height:1.5}
.sgr231{display:grid;grid-template-columns:70px 44px 1fr 1fr 40px;gap:4px;font-size:12px;padding:3px 6px;border-radius:7px;margin-top:3px}.sgr231.r{background:rgba(47,158,107,.1);font-weight:700}.sgr231.lite{grid-template-columns:70px 44px;color:var(--muted);border-left:2px dashed var(--line)}
.memo231{margin-top:6px;padding:7px 9px;border-radius:9px;background:var(--panel2,#f4f5fb);font-size:13px;white-space:pre-wrap}
.dx231{margin-top:8px}.dx231 .dh{display:flex;gap:8px;align-items:baseline;font-size:13.5px;font-weight:700}.lnk231{color:var(--accent);cursor:pointer}.st231.ro{cursor:default}.mood231{margin-top:6px}.hint231{margin-top:8px;padding:8px 10px;border-radius:10px;border:1px dashed var(--accent);font-size:12.5px;line-height:1.5}.stat231{border:0;background:transparent;font-size:18px;cursor:pointer;margin-left:auto;margin-right:6px}`;
st.textContent+=`
.rtw231{display:inline-flex;align-items:center;gap:2px}.rtw231 u{text-decoration:none;color:var(--muted);cursor:pointer;font-size:14px;padding:0 3px}
.sg231{display:grid;grid-template-columns:50px 1fr 1fr 1.25fr .8fr 22px;gap:4px;align-items:center;margin-top:5px}.sg231.hd{font-size:10.5px;color:var(--muted);margin-top:8px}.sg231 input,.ivi,.row231 input.ivi{min-width:0;width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:8px;padding:5px 4px;font:inherit;font-size:12.5px;text-align:center;background:transparent;color:inherit}.row231 input.ivi{width:62px}
.k231{font-size:11px;padding:3px 0;border-radius:7px;text-align:center;cursor:pointer;user-select:none;background:#eef0f8;color:#4a4f7a}.k231.w{background:#fff3dc;color:#8a5a10}.k231.r{background:#e3f6ec;color:#1f6b45}.k231.z{background:#e8eefc;color:#2f4f9a}.k231.cd{background:#eee8fa;color:#5d3f9a}
.sg231 .x{border:0;background:transparent;color:var(--muted);font-size:15px}.sgt231{margin-top:6px;font-weight:600}.pop231 textarea{width:100%;box-sizing:border-box;margin-top:6px;border:1px solid var(--line);border-radius:10px;padding:8px;background:transparent;color:inherit;font:inherit}`;
st.textContent+=`
.sp241{display:flex;align-items:center;gap:4px;font-size:11.5px;color:var(--muted);margin:2px 0 6px}.sp241 span{padding:3px 8px;border-radius:999px;cursor:pointer}.sp241 span.on{background:var(--accent);color:#fff;font-weight:700}.sp241 i{font-style:normal;opacity:.5}
.bk241{border:0;background:transparent;font-size:22px;color:var(--ink);cursor:pointer;padding:0 6px 0 0;line-height:1}
.tb241{display:flex;gap:2px;overflow-x:auto;border-bottom:1px solid var(--line);margin:4px 0 8px;scrollbar-width:none}.tb241::-webkit-scrollbar{display:none}.tb241 span{flex:none;padding:8px 10px 7px;font-size:13.5px;color:var(--muted);cursor:pointer;border-bottom:2.5px solid transparent;white-space:nowrap}.tb241 span.on{color:var(--ink);font-weight:800;border-bottom-color:var(--ink)}
.tb241.src span{flex:1;text-align:center}.tb241.pt{border-bottom:0;margin-top:0}.tb241.pt span{border:1px solid var(--line);border-radius:999px;padding:4px 11px;font-size:12.5px;margin-right:4px}.tb241.pt span.on{background:var(--ink);color:var(--panel,#fff);border-color:var(--ink)}
.q241{width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:10px 12px;background:var(--panel2,#f1f3f7);color:inherit;font:inherit;font-size:14px;margin-bottom:8px}
.pk241{display:flex;align-items:center;gap:10px;padding:11px 4px;border-bottom:1px solid var(--line);cursor:pointer;font-size:14.5px}.pk241>small{color:var(--muted);font-size:11.5px}.pk241>.mu{margin-left:auto}.pk241>u{margin-left:auto;text-decoration:none;color:var(--muted);font-size:16px;padding:0 4px}
.pk241.hid,.pk241.qh,.pk241.qs.qh{display:none}.pk241.qs:not(.qh){display:flex}.pk241.qa241{color:var(--accent);font-weight:700}.pk241[data-w231=rtload],.pk241[data-w231=cp241]{flex-wrap:wrap}.pk241[data-w231=rtload] small,.pk241[data-w231=cp241] small{flex-basis:100%;order:3}
.cb241{flex:none;width:20px;height:20px;border:1.5px solid var(--line);border-radius:5px;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;font-weight:800;color:#fff}.pk241.on .cb241{background:var(--accent);border-color:var(--accent)}.pk241.on b{color:var(--accent)}
.bw241{font-style:normal;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:999px;background:#e3f6ec;color:#1f6b45}.pt241{font-style:normal;font-size:10.5px;padding:1px 6px;border-radius:6px;background:var(--panel2,#eef0f5);color:var(--muted)}.pt241.cur{background:var(--accent);color:#fff}
.bar241{position:sticky;bottom:calc(-18px - env(safe-area-inset-bottom,0px));display:flex;gap:8px;padding:10px 0 calc(18px + env(safe-area-inset-bottom,0px));margin:0 0 calc(-18px - env(safe-area-inset-bottom,0px));background:var(--panel,#fff);z-index:3;box-shadow:0 -10px 12px -10px rgba(0,0,0,.12)}.bar241 .btn{padding:12px 14px;font-size:15px;border-radius:12px}.bar241 .btn.big{flex:1;font-weight:800}.bar241 .btn[disabled]{opacity:.45}
.vc241{border-radius:14px;padding:12px 14px;background:var(--panel2,#f4f5fb);margin:2px 0 4px}.vt241{display:flex;align-items:baseline;justify-content:space-between;font-weight:700}.vt241 b{font-size:24px;font-weight:800}.vt241 small{font-size:12px;color:var(--muted);font-weight:600}.vc241 .chips231{margin-top:6px;align-items:center}
.lh241{display:flex;align-items:baseline;justify-content:space-between;margin:12px 2px 4px}.lh241 b{font-size:16px}
.pc241{border:1px solid var(--line);border-radius:14px;margin-top:8px;background:var(--panel,#fff)}.pc241.op{border-color:var(--accent)}.pc241.dn{opacity:.6}.pc241.add{border-style:dashed;text-align:center;padding:13px;color:var(--muted);cursor:pointer;font-weight:700}
.pr241{display:flex;align-items:center;gap:6px;padding:10px 6px 10px 4px}.pr241 .hand{cursor:grab;color:var(--muted);touch-action:none;padding:6px 4px;font-size:13px}.nm241{flex:1;min-width:0;cursor:pointer}.nm241 b{font-size:15px}.nm241 small{display:block;color:var(--muted);font-size:13px;margin-top:2px}.no241{color:var(--accent)}
.mn241{border:0;background:transparent;font-size:20px;color:var(--muted);cursor:pointer;padding:4px 8px}.xm241{padding:0 10px 10px}.dt241{padding:0 10px 10px}.dt241 .ex231{border:0;padding:0;margin:0}.dt241 .ex231>.h{display:none}
.stb241{border-top:1px solid var(--line);padding-top:6px}.sr241{display:grid;grid-template-columns:44px 1fr 1fr 40px;align-items:center;gap:6px;padding:3px 0;border-radius:10px}.sr241.hd{font-size:11px;color:var(--muted);text-align:center}.sr241.hd span:first-child{text-align:center}
.n241{border:0;background:transparent;font-weight:700;color:var(--muted);font-size:14px;cursor:pointer;padding:6px 0}.sr241.wu{background:#fff7e6}.in241 input{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:9px;padding:7px 4px;text-align:center;font:inherit;font-size:15px;font-weight:700;background:transparent;color:inherit;-moz-appearance:textfield}.in241 input::-webkit-outer-spin-button,.in241 input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.rm241,.ck241{border:0;background:transparent;font-size:15px;color:var(--muted);cursor:pointer;padding:6px 0}.ck241{font-size:20px;opacity:.45}.ck241.on{opacity:1;color:var(--good,#2f9e6b);font-weight:900}
.stb241.run .sr241{padding:6px 0}.stb241.run .in241 input{font-size:19px;border-color:transparent;background:transparent}.sr241.cur{background:rgba(91,99,214,.09);box-shadow:inset 3px 0 0 var(--accent)}.sr241.cur .in241 input{color:var(--accent);font-size:24px}.sr241.ok .in241 input{opacity:.55}
.stb241.nokg .sr241{grid-template-columns:44px 1fr 40px}.stb241.nokg .sr241>span:nth-child(2){display:none}
.stb241.ps .sr241{grid-template-columns:40px 1fr 1fr 52px 30px}.rt2241{border:1px solid var(--line);background:transparent;border-radius:8px;font-size:11.5px;padding:6px 0;color:var(--muted);cursor:pointer;font-variant-numeric:tabular-nums}.rt2241.on{border-color:var(--accent);color:var(--accent);font-weight:700}
.rti241{display:inline-flex;align-items:center;gap:4px;font-size:12.5px}.rti241 input{width:58px;border:1.5px solid var(--accent);border-radius:9px;padding:5px 4px;text-align:center;font:inherit;font-weight:700;background:transparent;color:inherit}
.sa241{margin-top:6px;border:1.5px dashed var(--line);border-radius:10px;text-align:center;padding:9px;color:var(--accent);font-weight:700;cursor:pointer;font-size:13.5px}.bwn241{margin-top:6px}.rr241 .c231{font-size:12px;padding:4px 9px}
.tm241{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--accent);cursor:pointer;margin-bottom:6px}.tm241 b{font-size:18px;font-variant-numeric:tabular-nums}.tm241 .mu{margin-left:auto}
.rh241{font-size:22px!important;font-variant-numeric:tabular-nums;flex:1;text-align:center}.pb241{display:flex;gap:5px;margin:2px 0 12px}.pb241 i{flex:1;height:5px;border-radius:3px;background:var(--line);cursor:pointer}.pb241 i.ok{background:color-mix(in srgb,var(--accent) 45%,transparent)}.pb241 i.on{background:var(--accent);height:7px}
.rt241{font-size:20px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.rt241 b{font-weight:800}.rc241{margin:8px 0 6px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.rc241 .c231{flex:none;font-size:12.5px}
.rs241{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(91,99,214,.1);margin:4px 0 8px}.rs241 b{font-size:22px;font-variant-numeric:tabular-nums;color:var(--accent)}.rs241 .btn{margin-left:auto}.rs241n{margin:0 0 6px}.rs241n u{color:var(--accent);cursor:pointer}`;
document.head.appendChild(st);
window.__wk231={parseP,sess231,dayS231,agg,isEx,draw231,draftGet,bwAt,exLine,panel,renderWk,exHist,cat,restFor,prCheck,r7,parseLaps,segTot,fmtP};
})();
