/* ---- v13.134 (w227.js): 🍰 충동 창 다시 정리 (사용자 12/12 "충동 칩 칸 복잡하고 직관적이지 않아 · 뒤로가기 없음 · 입력 칸이 수치에 비해 너무 큼 · 중요한 것과 덜 중요한 것이 같은 크기 · 상황이 대응보다 먼저 · 시각은 자동 · 상황·그때 어땠는지 고른 뒤 맞는 대응 · 편집·되돌리기가 한 줄을 더 차지")
   · 화면 순서(참는 중 카드): ① 상황(메모 + 그때 어땠어요 칩) → ② 대응(고른 상황에 맞는 칩 — 배고픔=든든한 것 · 스트레스=물 한 잔 … · 💪 꾹 참기 · 🍬 다른 걸로) → 결과 단추. 시각·금액·지우기는 맨 아래 작은 한 줄.
   · 끝난 카드: 1줄 이름+상태 · 2줄 상황(태그·메모, 본문 글자) · 3줄 대응·시각·XP(작은 회색) + 오른쪽 ✎ ↩ 아이콘(줄 안 늘림). 카드 본문을 누르면 편집(상황 → 대응 → 금액·시각 한 줄).
   · 머리 ⚙ = 설정 화면(창 안, ‹ 뒤로) — 숫자 칸은 문장 속 좁은 칸. 🍬 다른 걸로(도파민 창)에도 ‹ 충동으로 단추.
   · 기록·점수 동작(add110·hold110·gave110·fill110·tough110·swap110·w166 편집 data-im166*)은 그대로. 새 저장 키: `C.imp110.sr227`({상황:[대응…]}, 배고픔은 `C.imp110.fill`).
   · 화면 상태(세션): `IM227={v:'main'|'set',open:{id:bool},dopa}`. 달력·날 고르기는 w169의 `IM169`·`data-d169`/`data-i169*` 처리 그대로. */
(function(){
const IM227={v:'main',open:{},dopa:false};window.IM227=IM227;
const IM169=window.IM169;
const ap=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||'');if(!m)return t||'';let h=+m[1];const s=h<12?'오전':'오후';h=h%12||12;return s+' '+h+':'+m[2]};
const md=k=>(+k.slice(5,7))+'/'+(+k.slice(8,10));
const wdn=k=>WDK[dowOf(k)];
const flt=x=>IM169.f==='a'||x.k===IM169.f;
const cls=s=>s==='h'||s==='w'?'ok':s==='g'?'bad':'pend';
const rsOf=x=>Array.isArray(x.rs)?x.rs:(x.fl?[x.fl]:[]);
const RSN='①②③④⑤⑥';
const rsNm=z=>z===TG110?'💪 '+z:z;
/* ---- 상황별 대응 ---- */
const DEF227={'피곤':['씻고 오기','10분 눕기'],'스트레스':['물 한 잔','5분 걷기'],'심심함':['다른 거 10분'],'외로움':['누구에게 연락'],'술자리':['물 한 잔','단백질 안주'],'보상심리':['작은 보상 고르기'],'습관적으로':['자리 옮기기','앱 닫기']};
const BUY227=['장바구니에만 두기','하루 자고 보기'];
function srOf227(){const c=cfg110(),u=(C.imp110||{}).sr227||{},o={};SIT110.forEach(s=>{o[s]=s==='배고픔'?c.fill.slice():Array.isArray(u[s])?u[s].slice(0,6):(DEF227[s]||[]).slice()});return o}
window.srOf227=srOf227;
function sug227(x){const sr=srOf227(),sit=x.sit||[],have=new Set(rsOf(x));let a=[];
  sit.forEach(s=>(sr[s]||[]).forEach(n=>a.push(n)));
  if(!sit.length)a=x.k==='f'?sr['배고픔'].slice():BUY227.slice();
  else if(x.k==='b')BUY227.forEach(n=>a.push(n));
  a.push(TG110);return [...new Set(a)].filter(n=>n&&!have.has(n)).slice(0,8)}
function sync(x,rs){if(rs.length)x.rs=rs.slice(0,6);else delete x.rs;const last=rs[rs.length-1];if(last)x.fl=String(last).slice(0,14);else delete x.fl}
/* 참는 중에 대응을 고르면 기다리기 시작(옛 fill110·tough110와 같은 뜻) */
function react227(id,nm){const f=find110(id);if(!f||!nm)return;const c=cfg110(),i=c.fill.indexOf(nm);
  if(i>=0){fill110(id,i);return}if(nm===TG110){tough110(id);return}
  const x=f.x,rs=rsOf(x).slice();if(rs.length>=6)return;rs.push(String(nm).slice(0,20));sync(x,rs);if(!x.w||x.w<Date.now())x.w=Date.now()+c.wait*60000;save(f.k)}
/* ---- 조각 ---- */
const stt=(x,s)=>{const K=IK110[x.k]||IK110.f;return {p:['◌','참는 중'],h:['✓',K[2]],w:['🔁','대신했어요'],g:['✕',K[3]]}[s]};
function sitLine(x,cls){const sit=x.sit||[];if(!sit.length&&!x.m)return '';
  return `<div class="${cls||'si227'}">${sit.map(z=>`<span class="tg227">${esc(z)}</span>`).join('')}${x.m?`<q>${esc(x.m)}</q>`:''}</div>`}
function tagChips(x){const sit=x.sit||[];return SIT110.map(z=>`<button type="button" class="chipbtn tc227" data-imsit110="${x.id}:${esc(z)}" aria-pressed="${sit.includes(z)}">${sit.includes(z)?'✓ ':''}${z}</button>`).join('')}
function memoIn(x,ph){return `<textarea class="imm110 mm227" data-imm110="${x.id}" maxlength="100" rows="2" autocomplete="off" placeholder="${ph}">${esc(x.m||'')}</textarea>`}
function picked(x,edit){const rs=rsOf(x),id=x.id;if(!rs.length)return '';
  return `<div class="pk227">${rs.map((z,i)=>edit?`<span class="im166p"><b>${RSN[i]||i+1}</b> ${esc(rsNm(z))}<button type="button" class="x" data-im166m="${id}|${i}|-1" aria-label="앞으로"${i?'':' disabled'}>◀</button><button type="button" class="x" data-im166m="${id}|${i}|1" aria-label="뒤로"${i<rs.length-1?'':' disabled'}>▶</button><button type="button" class="x" data-im166x="${id}|${i}" aria-label="빼기">✕</button></span>`:`<span class="pd227"><b>${RSN[i]||i+1}</b> ${esc(rsNm(z))}</span>`).join(edit?'':'<i aria-hidden="true">→</i>')}</div>`}
function sugChips(x,attr){return sug227(x).map(n=>`<button type="button" class="chipbtn sg227" ${attr}="${x.id}|${esc(n)}">${esc(rsNm(n))}</button>`).join('')}
/* ---- 참는 중 카드 ---- */
function isOpen(x,n){const o=IM227.open[x.id];return o!=null?o:(IM110.plan===x.id||n===1)}
function pendCard(z,n){const x=z.x,K=IK110[x.k]||IK110.f,td=gk76(),c=cfg110(),open=isOpen(x,n),now=Date.now();
  const rm=x.w?Math.ceil((x.w-now)/60000):null;
  const tmr=x.w?(rm>0?`<span class="tm227">⏳ ${rm}분</span>`:`<span class="tm227 due">⏰ 지금은?</span>`):'';
  const pv=pv110(x.k);
  const head=`<header class="hd227" data-im227t="${x.id}" role="button" aria-expanded="${open}"><b class="n227">${K[0]} ${esc(x.n)}</b>${z.k!==td?`<span class="dy227">${md(z.k)}</span>`:''}${tmr}<span class="cv227" aria-hidden="true">${open?'▴':'▾'}</span></header>`;
  const res=`<div class="rs227"><button type="button" class="btn" data-imh110="${x.id}">✓ ${K[2]} <small>+${pv.xp}XP${x.a?' · 💰'+won110(x.a):''}</small></button><button type="button" class="btn ghost" data-img110="${x.id}">${K[3]}</button></div>`;
  if(!open)return `<article class="c227 s-p">${head}${sitLine(x)}${res}</article>`;
  const foot=`<footer class="ft227"><span>${ap(x.t)} 적음</span><label>약 <input type="text" inputmode="numeric" data-cm111="1" class="ima110" data-imam110="${x.id}" placeholder="—" value="${cm110(x.a)}" aria-label="대략 얼마인지(원)">원</label><span class="gr"></span><button type="button" class="ic227" data-imed110="${x.id}" aria-pressed="${IM110.ed===x.id}" aria-label="고치기(순서·시각)" title="고치기(순서·시각)">✎</button><button type="button" class="ic227" data-imd110="${x.id}" aria-label="지우기" title="지우기">🗑</button></footer>`;
  if(IM110.ed===x.id)return `<article class="c227 s-p on">${head}${fdet110(x)}${res}${foot}</article>`;
  const lz=last110(x),hn=lz?`💡 지난번 ${md(lz.k)} ${esc(lz.x.n)}${(lz.x.sit||[]).length?' — '+esc(lz.x.sit.join('·')):''}${rsOf(lz.x).length?' · 대응 '+esc(rsOf(lz.x).map(rsNm).join(' → ')):' · 대응 없이 먹었어요'}`:'';
  let flow='';const altRow=`<div class="cr227">${c.alts[x.k].map((a,i)=>`<button type="button" class="chipbtn" data-imal110="${x.id}:${i}">${esc(a.n)}${a.c?' · '+won110(a.c):''}</button>`).join('')}</div>`;
  if(x.k==='b')flow=(rm>0?`<p class="wt227">⏳ ${rm}분 기다려 봐요 <button type="button" class="lk169" data-imsk110="${x.id}">바로 정할래요</button></p>`:'')+`<p class="wt227">물건은 오늘 사지 않는 게 먼저예요 — 정말 갖고 싶으면 보상함에</p>${altRow}`;
  else if(rsOf(x).length){
    if(rm>0)flow=`<p class="wt227">⏳ ${rm}분 기다려 봐요 · <button type="button" class="lk169" data-imsk110="${x.id}">바로 정할래요</button></p>`;
    else flow=`<p class="wt227">그래도 당기면 덜 나쁜 걸로 끝내요</p>${altRow}`}
  return `<article class="c227 s-p on">${head}
    ${hn?`<p class="hn227">${hn}</p>`:''}
    <section class="sx227"><h5><b>1</b> 지금 상황</h5>${memoIn(x,'어디서 뭐 하다가 당겼어요? (예: 녹음 끝나고 오는 길)')}<div class="cr227 tg">${tagChips(x)}</div></section>
    <section class="sx227 im110p"><h5><b>2</b> 대응 <small>${(x.sit||[]).length?'고른 상황에 맞춰':'상황을 고르면 맞는 대응이 떠요'}</small></h5>${picked(x)}<div class="cr227">${sugChips(x,'data-im227r')}<button type="button" class="chipbtn sg227 dp227" data-im227d="${x.k}">🍬 다른 걸로 ›</button></div>${flow}</section>
    ${res}${foot}</article>`}
/* ---- 끝난 카드 ---- */
function doneCard(z){const x=z.x,s=z.s,K=IK110[x.k]||IK110.f,open=IM110.ed===x.id,e=(s==='h'||s==='w')&&entryOf110(x),S=stt(x,s);
  const endT=x.gt||(e&&e.t&&/^\d{1,2}:\d{2}$/.test(e.t)?e.t:'')||x.t;
  const rs=rsOf(x),bits=[];
  if(rs.length)bits.push(rs.map(rsNm).map(esc).join(' → '));
  if(s==='w')bits.push(esc(x.alt||'')+'로 대신');
  bits.push(esc(ap(endT)));
  if(e&&e.xp)bits.push('+'+e.xp+'XP');
  if(x.a)bits.push(s==='g'?`<b class="mx227 sp">💸 ${won110(x.a)}</b>`:`<b class="mx227 sv">💰 ${won110(s==='w'&&x.ac&&x.a>x.ac?x.a-x.ac:x.a)} 아낌</b>`);

  const need=s==='g'&&!(x.sit||[]).length&&!x.m;
  return `<article class="c227 s-${s}${open?' on':''}">
    <div class="sm227" data-imed110="${x.id}" role="button" aria-expanded="${open}">
      <header class="hd227"><b class="n227">${K[0]} ${esc(x.n)}</b><span class="st227 ${s}"><i aria-hidden="true">${S[0]}</i> ${S[1]}</span></header>
      ${sitLine(x)||(need?'<div class="si227 nd">어떤 상황이었는지 적어 두면 다음에 도움이 돼요 ›</div>':'')}
      <div class="mt227"><span>${bits.join(' · ')}</span><span class="gr"></span><span class="ic227" aria-hidden="true">✎</span><button type="button" class="ic227" data-imu110="${x.id}" aria-label="되돌리기" title="되돌리기">↩</button></div>
    </div>${s==='g'&&!x.a&&!open?`<div class="ft227 ga227"><label>얼마였어요? 약 <input type="text" inputmode="numeric" data-cm111="1" class="ima110" data-imam110="${x.id}" placeholder="—" value="" aria-label="얼마 썼는지(원)">원</label></div>`:''}${open?fdet110(x):''}</article>`}
/* 편집 칸: 상황 → 대응 → 금액·시각 한 줄 (data-* 처리는 w110·w166 그대로) */
fdet110=function(x){const id=x.id,s=st110(x),e=(s==='h'||s==='w')&&entryOf110(x);
  const endT=x.gt||(e&&e.t&&/^\d{1,2}:\d{2}$/.test(e.t)?e.t:'');
  return `<div class="im110e im166 ed227">
    <section class="sx227"><h5>상황</h5>${memoIn(x,'어디서 뭐 하다가 당겼어요?')}<div class="cr227 tg">${tagChips(x)}</div></section>
    <section class="sx227"><h5>대응 <small>한 순서대로</small></h5>${picked(x,true)}<div class="cr227">${sugChips(x,'data-im166a')}</div>
      <div class="nw227"><input type="text" class="imm110" id="im166i-${id}" maxlength="20" autocomplete="off" placeholder="직접 적기"><button type="button" class="btn ghost sm" data-im166c="${id}">＋</button></div></section>
    <div class="ft227 ed"><label>약 <input type="text" inputmode="numeric" data-cm111="1" class="ima110" data-imam110="${id}" placeholder="—" value="${cm110(x.a)}" aria-label="얼마(원)">원</label>
      <label>적음 <input type="time" class="imt110 t227" data-im166t="${id}|t" value="${esc(/^\d{1,2}:\d{2}$/.test(x.t||'')?x.t:'')}"></label>${s!=='p'?`<label>끝 <input type="time" class="imt110 t227" data-im166t="${id}|gt" value="${esc(endT)}"></label>`:''}</div>
    <div class="ft227"><button type="button" class="lk169" data-imed110="${id}">▴ 접기</button><span class="gr"></span><span class="nt227">고쳐도 점수는 그대로예요</span></div></div>`};
/* ---- 묶음 ---- */
function pending227(){const p=recent110().filter(z=>z.s==='p');if(!p.length)return '';
  return `<section class="sec169"><h4 class="h169">참는 중 <b class="num">${p.length}</b></h4>${p.map(z=>pendCard(z,p.length)).join('')}</section>`}
function dstat(k){let ok=0,bad=0,pend=0;list110(k).forEach(x=>{if(!flt(x))return;const c=cls(st110(x));if(c==='ok')ok++;else if(c==='bad')bad++;else pend++});return {ok,bad,pend}}
function monthDays(a){const y=+a.slice(0,4),m=+a.slice(5,7);const n=new Date(Date.UTC(y,m,0)).getUTCDate();return {first:a.slice(0,8)+'01',last:a.slice(0,8)+String(n).padStart(2,'0')}}
function period(){const td=gk76(),an=IM169.anchor||td;
  if(IM169.mo){const m=monthDays(an);return {a:m.first,b:m.last<td?m.last:td,lab:an.slice(0,4)+'년 '+(+an.slice(5,7))+'월',scope:(+an.slice(5,7))+'월'}}
  const w=weekStart(an);return {a:w,b:addDays(w,6)<td?addDays(w,6):td,lab:md(w)+' ~ '+md(addDays(w,6)),scope:w===weekStart(td)?'이번 주':md(w)+' 주'}}
function eachDay(a,b,f){let k=a,n=0;while(k<=b&&n++<62){f(k);k=addDays(k,1)}}
function calendar227(){const td=gk76(),P=period(),an=IM169.anchor||td,s0=wkS71();
  const head=Array.from({length:7},(_,i)=>`<span>${WDK[(s0+i)%7]}</span>`).join('');let start,end,cells=[];
  if(IM169.mo){const m=monthDays(an);start=weekStart(m.first);end=addDays(weekStart(m.last),6)}else{start=weekStart(an);end=addDays(start,6)}
  eachDay(start,end,k=>{const st=dstat(k),fut=k>td,inM=!IM169.mo||k.slice(0,7)===an.slice(0,7),n=+k.slice(8,10);
    const kind=st.bad?'bad':st.ok?'ok':st.pend?'pend':'';
    const mk=[st.ok?`<span class="m ok">✓${st.ok}</span>`:'',st.bad?`<span class="m bad">✕${st.bad}</span>`:'',st.pend?`<span class="m pend">◌${st.pend}</span>`:''].join('');
    const lab=`${+k.slice(5,7)}월 ${n}일 ${wdn(k)}요일${st.ok?' 참음 '+st.ok:''}${st.bad?' 못 참음 '+st.bad:''}${st.pend?' 참는 중 '+st.pend:''}`;
    cells.push(`<button type="button" class="d169${kind?' k-'+kind:''}${k===IM169.sel?' sel':''}${k===td?' td':''}${inM?'':' out'}" data-d169="${k}"${fut?' disabled':''} aria-pressed="${k===IM169.sel}" aria-label="${lab}"><i class="n">${n}</i><span class="ms">${mk}</span></button>`)});
  return `<section class="sec169 cal169 cal227${IM169.mo?' mo':''}" aria-label="충동 달력">
    <div class="ch169"><button type="button" class="nv" data-i169="prev" aria-label="${IM169.mo?'이전 달':'이전 주'}">‹</button><b class="lb">${P.lab}</b><button type="button" class="nv" data-i169="next" aria-label="${IM169.mo?'다음 달':'다음 주'}">›</button><span class="gr"></span>
      <button type="button" class="lk169" data-i169="today">오늘</button><button type="button" class="lk169" data-i169="mode" aria-pressed="${IM169.mo}">${IM169.mo?'주 ▴':'월 ▾'}</button></div>
    <div class="wd169" aria-hidden="true">${head}</div><div class="gd169">${cells.join('')}</div>
    <div class="lg227"><span class="lgt">✓ 참음 · ✕ 못 참음 · ◌ 참는 중</span><span class="gr"></span><span class="sg227s" role="group" aria-label="보기">${['a','f','b'].map(f=>`<button type="button" data-i169f="${f}" aria-pressed="${IM169.f===f}">${f==='a'?'전체':IK110[f][0]}</button>`).join('')}</span></div></section>`}
function day227(){const td=gk76(),sd=IM169.sel||td,pend=new Set(recent110().filter(z=>z.s==='p').map(z=>z.x.id));
  const L=list110(sd).filter(x=>flt(x)&&!pend.has(x.id)).map(x=>({k:sd,x,s:st110(x)}));const st=dstat(sd);
  const ttl=sd===td?'오늘 결과':sd===addDays(td,-1)?'어제':md(sd);
  return `<section class="sec169"><h4 class="h169">${ttl} <small>${md(sd)} (${wdn(sd)})${st.ok?' · ✓ '+st.ok:''}${st.bad?' · ✕ '+st.bad:''}</small></h4>
    ${L.length?L.map(doneCard).join(''):`<p class="emp169">${sd===td?'당길 때 위에 적어 두면, 참은 건 밤에 ✓ 하나로 확정돼요.':'이 날은 기록이 없어요.'}</p>`}</section>`}
function stats227(){const P=period();let ok=0,bad=0,hold=0,sav=0,spent=0,tried=0,nS=0,nG=0,nU=0,smN=0,smS=0;const bands={},sits={};
  eachDay(P.a,P.b,k=>list110(k).forEach(x=>{if(!flt(x))return;const s=st110(x);
    if(s==='h'){ok++;hold+=x.a||0;if(x.a)nS++}else if(s==='w'){ok++;const v=x.a&&x.ac&&x.a>x.ac?x.a-x.ac:0;sav+=v;if(v)nS++}
    else if(s==='g'){bad++;spent+=x.a||0;if(x.a){nG++;if(x.a<10000){smN++;smS+=x.a}}else nU++;if(x.fl||x.w||(x.rs||[]).length)tried++;const h=hr110(x);if(h!=null){const b=band110(h);bands[b]=(bands[b]||0)+1}(x.sit||[]).forEach(z=>sits[z]=(sits[z]||0)+1)}}));
  const tot=ok+bad,pct=tot?Math.round(ok/tot*100):null;
  const bar=m=>{const a=top110(m,3);if(!a.length)return '<p class="emp169">—</p>';const mx=a[0][1];
    return a.map(([n,v])=>`<div class="br169"><span class="l">${esc(n)}</span><span class="t" aria-hidden="true"><i style="width:${Math.max(8,Math.round(v/mx*100))}%"></i></span><b>${v}</b></div>`).join('')};
  const op=!!IM227.st,svd=hold+sav;
  const eqv=n=>{const e=n>0?eq110(n,1):'';return e?'≈ '+esc(e):''};
  const g=svd>0?goal110(svd):null,gl=g&&g.aff?`🎁 보상함 ‘${esc(g.aff.n)}’ 값`:g&&g.near?`🎁 ‘${esc(g.near.n)}’까지 ${Math.min(99,Math.round(svd/g.near.w*100))}%`:'';
  const money=(svd||spent||ok||bad)?`<div class="mo227" aria-label="돈">
      <div class="mq227 sv"><span class="ml">💰 아낀 돈</span><b class="mv">${svd?won110(svd):'—'}</b><span class="ms">${svd?`참아서 ${nS}번${eqv(svd)?' · '+eqv(svd):''}`:ok?'금액을 적으면 쌓여요':'아직 없어요'}</span>${gl?`<span class="ms">${gl}</span>`:''}</div>
      <div class="mq227 sp"><span class="ml">💸 나간 돈</span><b class="mv">${spent?won110(spent):'—'}</b><span class="ms">${spent?`못 참아서 ${nG}번${eqv(spent)?' · '+eqv(spent):''}`:bad?'얼마였는지 적어 두면 보여요':'없어요 👍'}</span>${smN>1?`<span class="ms">그중 만 원 미만 ${smN}건 ${won110(smS)}</span>`:''}${nU?`<span class="ms">금액 모름 ${nU}건</span>`:''}</div>
      ${svd&&spent?`<p class="df227">${svd>=spent?`아낀 돈이 <b>${won110(svd-spent)}</b> 더 많아요`:`나간 돈이 <b>${won110(spent-svd)}</b> 더 많아요`}</p>`:''}</div>`:'';
  return `<section class="sec169 st227s st169s im110hs${op?' on':''}"><button type="button" class="kh227" data-im227st="1" aria-expanded="${op}"><b class="lb">${P.scope}</b><span><b>${ok}</b> ✓ 참음</span><span><b>${bad}</b> ✕ 못 참음</span><span><b>${pct==null?'–':pct+'%'}</b> 참은 비율</span><span class="gr"></span><span class="cv227" aria-hidden="true">${op?'▴':'▾'}</span></button>${money}<div class="kb227">
    ${bad?`<div class="g2-169${Object.keys(sits).length?'':' one'}"><div><h5>⏰ 언제 못 참았나</h5>${bar(bands)}</div>${Object.keys(sits).length?`<div><h5>🏷 그때 상황</h5>${bar(sits)}</div>`:''}</div>
      <p class="tr169">못 참은 ${bad}건 중 대응을 해 본 건 <b>${tried}건</b></p>`:''}${!bad?'<p class="emp169">못 참은 기록이 없어서 더 볼 건 없어요.</p>':''}</div></section>`}
/* ---- 설정 화면 ---- */
function n227(k,v,lo,hi,w){return `<input type="number" class="nm227" min="${lo}" max="${hi}" data-imc110="${k}" value="${v}" style="width:${w||3.4}em">`}
function settings227(){const c=cfg110(),af=card110('f'),ab=card110('b'),sr=srOf227();
  const srT=SIT110.map(s=>s+': '+(sr[s]||[]).join(', ')).join('\n');
  return `<div class="set227">
    <section class="sx227"><h5>보상</h5>
      <p class="sl227">적으면 ${n227('rx',c.rx,0,10)} XP · 하루 ${n227('max',c.max,0,20)}번까지</p>
      <p class="sl227">대응 뒤 ${n227('wait',c.wait,5,60)}분 기다리기</p>
      <p class="sl227">덜 나쁜 걸로 대신하면 ${n227('sw',c.sw,0,10)} XP · 하루 ${n227('swmax',c.swmax,0,10)}번까지</p>
      <p class="sl227">아낀 돈 ${n227('gr',c.gr,0,5000,4.6)}원마다 1G <span class="muted">(0=끔)</span></p>
      <p class="sl227">보상함 환산 1G = <input type="text" inputmode="numeric" data-cm111="1" class="nm227" data-imc110="won" value="${cm110(c.won)}" style="width:4.6em">원</p>
      <p class="nt227">참았을 때 점수는 카드 그대로 — ${IK110.f[0]} ${af?esc(af.name):pvTxt110(pv110('f'))} · ${IK110.b[0]} ${ab?esc(ab.name):pvTxt110(pv110('b'))} (편집 → 행동에서). 먹었어요·샀어요는 기록만 남아요.</p></section>
    <section class="sx227"><h5>상황별 대응 <small>한 줄에 '상황: 대응, 대응'</small></h5><textarea rows="8" data-im227sr="1">${esc(srT)}</textarea></section>
    <section class="sx227"><h5>덜 나쁜 걸로 끝내기 <small>뒤에 금액을 적으면 아낀 돈을 셈해요</small></h5>
      <label class="tl227">${IK110.f[0]} 먹고 싶을 때<textarea rows="3" data-imt110="altf">${esc(altTxt110(c.alts.f))}</textarea></label>
      <label class="tl227">${IK110.b[0]} 사고 싶을 때 <small>'보상함'이 들어가면 보상함에 적어요</small><textarea rows="2" data-imt110="altb">${esc(altTxt110(c.alts.b))}</textarea></label></section>
    <section class="sx227"><h5>내 기준 <small>쓴 돈이 이것의 몇 개 값인지 — 한 줄에 '이름 금액'</small></h5><textarea rows="5" data-imt110="units">${esc(altTxt110(c.units))}</textarea></section></div>`}
/* ---- 그리기 ---- */
function body227(){return pending227()+stats227()+calendar227()+day227()}   // v13.137: 돈·요약을 달력 위로(눈에 먼저), 달력과 그날 기록은 붙여 둠
function compose227(){return `<div class="cmp227"><div class="in227"><span class="kd227" role="group" aria-label="무엇이 당기나요">${['f','b'].map(k=>`<button type="button" data-imk110="${k}" aria-pressed="${IM110.kind===k}" aria-label="${IK110[k][1]}" title="${IK110[k][1]}">${IK110[k][0]}</button>`).join('')}</span><input id="imp110N" maxlength="30" autocomplete="off" placeholder=""><input id="imp110A" type="text" inputmode="numeric" data-cm111="1" autocomplete="off" placeholder="약 원" aria-label="대략 얼마(원, 선택)"><button type="button" class="btn" data-imadd110="1">적기</button></div>
    <div class="row rc169" id="imp110R"></div><div id="imp110C" class="tiny muted"></div></div>`}
function shell227(){
  if(IM227.v==='set')return `<div class="sh sh227"><button type="button" class="bk227" data-im227v="main" aria-label="뒤로">‹</button><h3>충동 설정</h3><span class="gr"></span><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div id="imp227S">${settings227()}</div>`;
  return `<div class="sh sh227">${IM227.from?'<button type="button" class="bk227" data-im227bd="1" aria-label="지금 어때?로 돌아가기">‹</button>':''}<h3>🍰 충동</h3><span class="gr"></span><button type="button" class="ic227 lg" data-im227v="set" aria-label="보상·대응 설정" title="보상·대응 설정">⚙</button><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    ${compose227()}<div id="imp110L"></div>`}
redraw110=function(){const L=$('imp110L');if(L)L.innerHTML=body227();upd110();const R=$('imp110R');if(R)R.innerHTML=recipes110();
  document.querySelectorAll('#sheetC [data-imk110]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.imk110===IM110.kind));
  const i=$('imp110N');if(i)i.placeholder=IM110.kind==='f'?'먹고 싶은 것 (예: 치킨)':'사고 싶은 것 (예: 이어폰)'};
function draw227(){sheetCtx={imp110:1};openSheet(shell227());if(IM227.v==='main')redraw110()}
window.draw227=draw227;
sheet110=function(kind){IM227.from=sheetCtx&&sheetCtx.dnow&&!$('sheet').hidden?(ui.dst||'urge'):null;if(kind)IM110.kind=kind==='b'?'b':'f';IM227.v='main';IM169.sel=gk76();IM169.anchor=IM169.sel;draw227()};
/* ---- 동작 ---- */
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;let b;const done=()=>{e.preventDefault();e.stopPropagation()};
  if((b=T.closest('[data-im227b]'))){done();IM227.dopa=false;closeSheet();setTimeout(()=>{IM227.v='main';draw227()},60);return}
  if(!(sheetCtx&&sheetCtx.imp110))return;
  if((b=T.closest('[data-im227bd]'))){done();const st=IM227.from||'urge';IM227.from=null;IM227.dopa=false;closeSheet();setTimeout(()=>{ui.dst=st;openDopaNow(st)},60);return}
  if((b=T.closest('[data-im227st]'))){done();IM227.st=!IM227.st;redraw110();return}
  if((b=T.closest('[data-im227v]'))){done();IM227.v=b.dataset.im227v;draw227();const s=$('sheetC');if(s)s.scrollTop=0;return}
  if((b=T.closest('[data-im227t]'))){done();const id=b.dataset.im227t,n=recent110().filter(z=>z.s==='p').length,f=find110(id);if(f){IM227.open[id]=!isOpen(f.x,n);if(!IM227.open[id]&&IM110.plan===id)IM110.plan=null}redraw110();return}
  if((b=T.closest('[data-im227r]'))){done();const q=b.dataset.im227r,i=q.indexOf('|');react227(q.slice(0,i),q.slice(i+1));redraw110();return}
  if((b=T.closest('[data-im227d]'))){done();const st=b.dataset.im227d==='b'?'urge':'binge';IM227.dopa=true;closeSheet();setTimeout(()=>{ui.dst=st;openDopaNow(st)},60);return}
},true);
addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-im227sr]'))return;e.stopPropagation();
  const o={};String(t.value||'').split('\n').forEach(l=>{const m=l.match(/^\s*([^:：]+)[:：](.*)$/);if(!m)return;const s=m[1].trim();if(!SIT110.includes(s))return;o[s]=m[2].split(/[,，]/).map(z=>z.trim().slice(0,20)).filter(Boolean).slice(0,6)});
  C.imp110=C.imp110||{};if(o['배고픔']&&o['배고픔'].length)C.imp110.fill=o['배고픔'].map(z=>z.slice(0,14)).slice(0,8);delete o['배고픔'];
  C.imp110.sr227=o;save('config');toast('저장했어요')},true);
undo110=(function(prev){return function(id){if(IM110.ed===id)IM110.ed=null;return prev.apply(this,arguments)}})(undo110);   // 되돌린 뒤엔 참는 중 흐름(상황 → 대응)으로
/* 🍬 다른 걸로(도파민 창)에서 ‹ 충동으로 */
openDopaNow=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{if(IM227.dopa){const sc=$('sheetC'),h=sc&&sc.querySelector('.sh');sc&&sc.querySelector('.im110d')?.remove();
    if(h&&!h.querySelector('[data-im227b]'))h.insertAdjacentHTML('afterbegin','<button type="button" class="bk227" data-im227b="1" aria-label="충동으로 돌아가기">‹</button>');if(h)h.classList.add('sh227')}}catch(x){console.error(x)}return r}})(openDopaNow);
closeSheet=(function(prev){return function(){const was=sheetCtx&&sheetCtx.dnow;const r=prev.apply(this,arguments);if(was)IM227.dopa=false;return r}})(closeSheet);
})();
