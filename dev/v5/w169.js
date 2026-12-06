/* ---- v13.58 (w169.js): 🍰 충동 창 다시 설계 — 달력 통계 + 시선 순서 (사용자 12/3 "충동 달력 통계 시작 · 충동 칩 화면이 내 미감·레이아웃 원칙에 심각하게 위배 → UI/UX·인지시각 전문가처럼 혁명적으로 개선")
   설계 원칙(사용자 규칙 그대로): 쓰지 않는 칸은 접기 · 줄마다 단추 늘리지 않기 · 색만으로 구분 금지(글자·모양 같이) · 화면 오가지 않기 · 파란 넓은 면 금지.
   위에서 아래로 한 번에 읽히는 순서: ① 적기(종류 2칸 + 입력 한 줄 + 자주 적은 것 가로 줄) → ② 참는 중 카드(이름·남은 시간·큰 단추 하나 + 작은 글자 단추) → ③ 달력(주 한 줄 ↔ 월, 날짜마다 ✓참음·✕못 참음·◌참는 중 개수, 누르면 그날 기록) → ④ 한눈에(참음·못 참음·참은 비율, 못 참은 시간대·상황 TOP3) → ⑤ ⚙ 보상 수치(접힘).
   · 기록·동작(w110·w166의 data-im* 클릭·저장)은 그대로, 화면(`sheet110`·`redraw110`·`fdet110`)만 다시 그림. 새 저장 키 없음(보는 날·펼침은 세션 상태 `IM169`).
   · 달력 칸 모양: 참음만=실선+연한 면 · 못 참음 있음=굵은 점선 테두리 · 참는 중=점선 가는 테두리 / 날짜 숫자 + ✓n ✕n ◌n 글자(색 없이도 읽힘) / 오늘=날짜가 채운 동그라미, 고른 날=굵은 검정 테두리. */
(function(){
const IM169={sel:null,anchor:null,mo:false,f:'a'};
window.IM169=IM169;
const ap=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||'');if(!m)return t||'';let h=+m[1];const s=h<12?'오전':'오후';h=h%12||12;return s+' '+h+':'+m[2]};
const md=k=>(+k.slice(5,7))+'/'+(+k.slice(8,10));
const wdn=k=>WDK[dowOf(k)];
const flt=x=>IM169.f==='a'||x.k===IM169.f;
const cls=s=>s==='h'||s==='w'?'ok':s==='g'?'bad':'pend';
function dstat(k){let ok=0,bad=0,pend=0;list110(k).forEach(x=>{if(!flt(x))return;const c=cls(st110(x));if(c==='ok')ok++;else if(c==='bad')bad++;else pend++});return {ok,bad,pend}}
function monthDays(a){const y=+a.slice(0,4),m=+a.slice(5,7);const n=new Date(Date.UTC(y,m,0)).getUTCDate();return {first:a.slice(0,8)+'01',last:a.slice(0,8)+String(n).padStart(2,'0')}}
function period(){const td=gk76(),an=IM169.anchor||td;
  if(IM169.mo){const m=monthDays(an);return {a:m.first,b:m.last<td?m.last:td,lab:an.slice(0,4)+'년 '+(+an.slice(5,7))+'월',scope:(+an.slice(5,7))+'월'}}
  const w=weekStart(an);return {a:w,b:addDays(w,6)<td?addDays(w,6):td,lab:md(w)+' ~ '+md(addDays(w,6)),scope:w===weekStart(td)?'이번 주':md(w)+' 주'}}
function eachDay(a,b,f){let k=a,n=0;while(k<=b&&n++<62){f(k);k=addDays(k,1)}}
/* ---- ① 적기 ---- */
function recipes169(){const ns=names110();return ns.length?ns.map(n=>`<button type="button" class="chipbtn" data-imn110="${esc(n)}">${esc(n)}</button>`).join(''):''}
/* ---- ② 카드 ---- */
function stepper(x){if(x.k!=='f')return '';const r=x.w?Math.ceil((x.w-Date.now())/60000):0,st=!x.w?1:r>0?2:3;
  return `<ol class="stp169" aria-label="대응 순서">${['든든하게','기다리기','정하기'].map((n,i)=>`<li class="${i+1<st?'dn':i+1===st?'on':''}"${i+1===st?' aria-current="step"':''}><b>${i+1<st?'✓':i+1}</b> ${n}</li>`).join('')}</ol>`}
function card(z){const x=z.x,K=IK110[x.k]||IK110.f,s=z.s,td=gk76(),open=IM110.ed===x.id,pl=IM110.plan===x.id&&s==='p',c=cfg110();
  const e=(s==='h'||s==='w')&&entryOf110(x);
  const stt={p:['◌','참는 중'],h:['✓',K[2]],w:['🔁','대신했어요'],g:['✕',K[3]]}[s];
  const tmr=s==='p'&&x.w?(x.w>Date.now()?`⏳ ${Math.ceil((x.w-Date.now())/60000)}분 남음`:'⏰ 지금은?'):'';
  const when=ap(s!=='p'&&x.gt?x.gt:x.t)+(z.k!==td?' · '+md(z.k)+(s==='p'?' · 어제':''):'');
  const amtIn=`<label class="am169">약 <input type="text" inputmode="numeric" data-cm111="1" class="ima110" data-imam110="${x.id}" placeholder="얼마? 원" value="${cm110(x.a)}" aria-label="대략 얼마인지(원)"></label>`;
  let meta='';
  if(s==='p')meta=`<span>${esc(when)}</span>${amtIn}`;
  else if(s==='g')meta=`<span>${esc(when)} · 기록만</span>${amtIn}`;
  else if(s==='h')meta=`<span>${esc(when)}${e&&e.xp?' · +'+e.xp+'XP':''}${x.a?' · 약 '+won110(x.a)+' 아낌':''}</span>`;
  else meta=`<span>${esc(when)} · ${esc(x.alt||'')}로 대신${e&&e.xp?' · +'+e.xp+'XP':''}${x.a?' · 약 '+won110(x.a):''}</span>`;
  const sm=ftxt110(x);
  const acts=s==='p'
    ?`<div class="ac169"><button type="button" class="btn" data-imh110="${x.id}">✓ ${K[2]}</button><button type="button" class="btn ghost" data-img110="${x.id}">${K[3]}</button></div>
      <div class="lk169r"><button type="button" class="lk169" data-impl110="${x.id}" aria-pressed="${pl}">🧭 대응</button><button type="button" class="lk169" data-imed110="${x.id}" aria-pressed="${open}">✎ 편집</button><button type="button" class="lk169 dz" data-imd110="${x.id}" aria-label="지우기">🗑 지우기</button></div>`
    :`<div class="lk169r"><button type="button" class="lk169" data-imed110="${x.id}" aria-pressed="${open}">✎ 편집</button><button type="button" class="lk169" data-imu110="${x.id}">↩ 되돌리기</button></div>`;
  return `<article class="c169 s-${s}${s!=='p'?' im110r done':''}"><header><span class="st169 ${s}"><i aria-hidden="true">${stt[0]}</i> ${stt[1]}</span><b class="n169">${K[0]} ${esc(x.n)}</b>${tmr?`<span class="tm169">${tmr}</span>`:''}</header>
    <div class="mt169">${meta}</div>${sm?sm.replace('<div class="tiny muted">','<div class="sm169">'):''}${acts}
    ${pl?`<div class="plan169 im110p">${stepper(x)}${plan110(x,c)}</div>`:''}${open?fdet110(x):''}</article>`}
function pending169(){const p=recent110().filter(z=>flt(z.x)||true&&z.s==='p').filter(z=>z.s==='p');
  if(!p.length)return '';const pf=pv110('f'),pb=pv110('b');
  return `<section class="sec169"><h4 class="h169"><span aria-hidden="true">◌</span> 참는 중 <b class="num">${p.length}</b><small>참으면 ${IK110.f[0]} ${pvTxt110(pf)} · ${IK110.b[0]} ${pvTxt110(pb)}</small></h4>${p.map(card).join('')}</section>`}
/* ---- ③ 달력 ---- */
function calendar169(){const td=gk76(),P=period(),an=IM169.anchor||td,s0=wkS71();
  const head=Array.from({length:7},(_,i)=>`<span>${WDK[(s0+i)%7]}</span>`).join('');
  let start,end,cells=[];
  if(IM169.mo){const m=monthDays(an);start=weekStart(m.first);end=weekStart(m.last);end=addDays(end,6)}
  else{start=weekStart(an);end=addDays(start,6)}
  eachDay(start,end,k=>{const st=dstat(k),fut=k>td,inM=!IM169.mo||k.slice(0,7)===an.slice(0,7),n=+k.slice(8,10);
    const kind=st.bad?'bad':st.ok?'ok':st.pend?'pend':'';
    const mk=[st.ok?`<span class="m ok">✓${st.ok}</span>`:'',st.bad?`<span class="m bad">✕${st.bad}</span>`:'',st.pend?`<span class="m pend">◌${st.pend}</span>`:''].join('');
    const lab=`${+k.slice(5,7)}월 ${n}일 ${wdn(k)}요일${st.ok?' 참음 '+st.ok:''}${st.bad?' 못 참음 '+st.bad:''}${st.pend?' 참는 중 '+st.pend:''}`;
    cells.push(`<button type="button" class="d169${kind?' k-'+kind:''}${k===IM169.sel?' sel':''}${k===td?' td':''}${inM?'':' out'}" data-d169="${k}"${fut?' disabled':''} aria-pressed="${k===IM169.sel}" aria-label="${lab}"><i class="n">${n}</i><span class="ms">${mk}</span></button>`)});
  return `<section class="sec169 cal169${IM169.mo?' mo':''}" aria-label="충동 달력">
    <div class="ch169"><button type="button" class="nv" data-i169="prev" aria-label="${IM169.mo?'이전 달':'이전 주'}">‹</button><b class="lb">${P.lab}</b><button type="button" class="nv" data-i169="next" aria-label="${IM169.mo?'다음 달':'다음 주'}">›</button><span class="gr"></span>
      <button type="button" class="chipbtn" data-i169="today">오늘</button><button type="button" class="chipbtn" data-i169="mode" aria-pressed="${IM169.mo}">${IM169.mo?'주로 ▴':'월로 ▾'}</button></div>
    <div class="wd169" aria-hidden="true">${head}</div><div class="gd169">${cells.join('')}</div>
    <p class="lg169"><span class="lgi"><b class="lgg">✓</b>참음</span><span class="lgi"><b class="lgg">✕</b>못 참음</span><span class="lgi"><b class="lgg">◌</b>참는 중</span><span class="gr"></span>${['a','f','b'].map(f=>`<button type="button" class="chipbtn" data-i169f="${f}" aria-pressed="${IM169.f===f}">${f==='a'?'전체':IK110[f][0]}</button>`).join('')}</p></section>`}
function day169(){const td=gk76(),sd=IM169.sel||td,pend=new Set(recent110().filter(z=>z.s==='p').map(z=>z.x.id));
  const L=list110(sd).filter(x=>flt(x)&&!pend.has(x.id)).map(x=>({k:sd,x,s:st110(x)}));const st=dstat(sd);
  const ttl=sd===td?'오늘 결과':sd===addDays(td,-1)?'어제':md(sd);
  return `<section class="sec169"><h4 class="h169">${ttl} · ${md(sd)} (${wdn(sd)})<small>${st.ok?'✓ 참음 '+st.ok:''}${st.ok&&st.bad?' · ':''}${st.bad?'✕ 못 참음 '+st.bad:''}${!st.ok&&!st.bad?(L.length?'':'기록 없음'):''}</small></h4>
    ${L.length?L.map(card).join(''):`<p class="emp169">${sd===td?'오늘은 아직 정한 게 없어요. 당길 때 위에 적어 두면 밤에 결과만 누르면 돼요.':'이 날은 기록이 없어요.'}</p>`}</section>`}
/* ---- ④ 한눈에 ---- */
function stats169(){const P=period();let ok=0,bad=0,hold=0,sav=0,spent=0,tried=0;const bands={},sits={};
  eachDay(P.a,P.b,k=>list110(k).forEach(x=>{if(!flt(x))return;const s=st110(x);
    if(s==='h'){ok++;hold+=x.a||0}else if(s==='w'){ok++;sav+=x.a&&x.ac&&x.a>x.ac?x.a-x.ac:0}
    else if(s==='g'){bad++;spent+=x.a||0;if(x.fl||x.w||(x.rs||[]).length)tried++;const h=hr110(x);if(h!=null){const b=band110(h);bands[b]=(bands[b]||0)+1}(x.sit||[]).forEach(z=>sits[z]=(sits[z]||0)+1)}}));
  const tot=ok+bad,pct=tot?Math.round(ok/tot*100):null;
  const bar=(m,unit)=>{const a=top110(m,3);if(!a.length)return '<p class="emp169">아직 기록이 없어요.</p>';const mx=a[0][1];
    return a.map(([n,v],i)=>`<div class="br169"><span class="l">${esc(n)}</span><span class="t" aria-hidden="true"><i style="width:${Math.max(8,Math.round(v/mx*100))}%"></i></span><b>${v}${unit}</b>${i===0&&a.length>1&&v>a[1][1]?'<em>가장 잦음</em>':''}</div>`).join('')};
  const eqS=spent?eq110(spent,1):'';
  return `<section class="sec169 st169s im110hs"><h4 class="h169">${P.scope} 한눈에<small>${IM169.f==='a'?'먹고 싶음 + 사고 싶음':IK110[IM169.f][1]}</small></h4>
    <div class="kp169"><div><b class="v">${ok}</b><span>✓ 참음</span></div><div><b class="v">${bad}</b><span>✕ 못 참음</span></div><div><b class="v">${pct==null?'–':pct+'%'}</b><span>참은 비율</span></div></div>
    ${(hold+sav||spent)?`<p class="mn169">${hold+sav?`아낀 약 <b>${won110(hold+sav)}</b>`:''}${hold+sav&&spent?' · ':''}${spent?`못 참아 쓴 약 <b>${won110(spent)}</b>${eqS?' ≈ '+esc(eqS):''}`:''}</p>`:''}
    ${sum110().filter(l=>/미만/.test(l)).map(l=>`<p class="mn169">${esc(l)}</p>`).join('')}
    ${bad?`<div class="g2-169"><div><h5>언제 못 참았나</h5>${bar(bands,'건')}</div><div><h5>그때 상황</h5>${bar(sits,'건')}</div></div>
      <p class="tr169">못 참은 ${bad}건 중 먹기 전에 든든한 것·기다리기를 해 본 건 <b>${tried}건</b></p>`:(tot?'<p class="emp169">이 기간엔 못 참은 기록이 없어요.</p>':'<p class="emp169">이 기간엔 아직 기록이 없어요.</p>')}</section>`}
function body169(){return pending169()+calendar169()+day169()+stats169()}
redraw110=function(){const L=$('imp110L');if(L)L.innerHTML=body169();upd110();const R=$('imp110R');if(R)R.innerHTML=recipes169();
  document.querySelectorAll('#sheetC [data-imk110]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.imk110===IM110.kind));
  const i=$('imp110N');if(i)i.placeholder=IM110.kind==='f'?'예: 치킨 · 케이크':'예: 새 이어폰 · 옷'};
/* ---- 편집 칸(w166 것을 다시 그림: 묶음·글자 크기만 다듬음, data-* 그대로) ---- */
const RSN='①②③④⑤⑥';
function rsOf(x){return Array.isArray(x.rs)?x.rs:(x.fl?[x.fl]:[])}
function endT(x){if(x.gt)return x.gt;const e=(x.s==='h'||x.s==='w')&&entryOf110(x);return e&&e.t&&/^\d{1,2}:\d{2}$/.test(e.t)?e.t:''}
fdet110=function(x){const sit=x.sit||[],rs=rsOf(x),c=cfg110(),id=x.id;const opts=[...c.fill,TG110].filter(n=>!rs.includes(n));
  const picked=rs.length?rs.map((z,i)=>`<span class="im166p"><b>${RSN[i]||i+1}</b> ${esc(z===TG110?'💪 '+z:z)}<button type="button" class="x" data-im166m="${id}|${i}|-1" aria-label="앞으로"${i?'':' disabled'}>◀</button><button type="button" class="x" data-im166m="${id}|${i}|1" aria-label="뒤로"${i<rs.length-1?'':' disabled'}>▶</button><button type="button" class="x" data-im166x="${id}|${i}" aria-label="빼기">✕</button></span>`).join(''):'<span class="tiny muted">아직 없어요 — 아래에서 고른 순서대로 쌓여요</span>';
  const tmEnd=x.s&&x.s!=='p'?`<label>끝낸 시각 <input type="time" class="imt110" data-imtm110="${id}" data-im166t="${id}|gt" value="${esc(endT(x))}"></label>`:'';
  return `<div class="im110e im166 ed169"><p class="tiny muted ed-n">나중에 고쳐도 돼요 — 점수는 그대로고 기록만 바뀌어요</p>
    <div class="ed-s"><h5>시각</h5><div class="ed-r"><label>적은 시각 <input type="time" class="imt110" data-im166t="${id}|t" value="${esc(/^\d{1,2}:\d{2}$/.test(x.t||'')?x.t:'')}"></label>${tmEnd}</div></div>
    <div class="ed-s"><h5>대응 <small>한 일을 순서대로 (예: 꾹 참기 → 삶은 계란)</small></h5><div class="ed-r">${picked}</div>
      <div class="ed-r">${opts.map(n=>`<button type="button" class="chipbtn" data-im166a="${id}|${esc(n)}">${n===TG110?'💪 ':''}${esc(n)} ＋</button>`).join('')}</div>
      <div class="ed-r nw"><input type="text" class="imm110" id="im166i-${id}" maxlength="20" autocomplete="off" placeholder="직접 적기 (예: 삶은 계란 두 개)"><button type="button" class="btn ghost sm" data-im166c="${id}">＋ 추가</button></div></div>
    <div class="ed-s"><h5>그때 어땠어요?</h5><div class="ed-r">${SIT110.map(z=>`<button type="button" class="chipbtn" data-imsit110="${id}:${esc(z)}" aria-pressed="${sit.includes(z)}">${sit.includes(z)?'✓ ':''}${z}</button>`).join('')}</div></div>
    <div class="ed-s"><h5>메모</h5><div class="ed-r nw"><input type="text" class="imm110" data-imm110="${id}" maxlength="100" autocomplete="off" placeholder="상황·내가 한 행동 (예: 야근 후 배달앱을 열었다)" value="${esc(x.m||'')}"></div></div>
    <button type="button" class="lk169" data-imed110="${id}">▴ 접기</button></div>`};
/* ---- 열기 ---- */
sheet110=function(kind){
  if(kind)IM110.kind=kind==='b'?'b':'f';const c=cfg110(),af=card110('f'),ab=card110('b');
  IM169.sel=gk76();IM169.anchor=IM169.sel;
  sheetCtx={imp110:1};
  openSheet(`<div class="sh"><h3>🍰 충동 <small class="muted">참으면 밤에 확정</small></h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    <div class="cmp169"><span class="seg k169" role="group" aria-label="무엇이 당기나요">${['f','b'].map(k=>`<button type="button" data-imk110="${k}" aria-pressed="${IM110.kind===k}">${IK110[k][0]} ${IK110[k][1]}</button>`).join('')}</span>
      <div class="row in169"><input id="imp110N" maxlength="30" autocomplete="off" placeholder=""><input id="imp110A" type="text" inputmode="numeric" data-cm111="1" autocomplete="off" placeholder="얼마쯤? 원" aria-label="대략 얼마(원, 선택)"><button type="button" class="btn" data-imadd110="1">적기</button></div>
      <div id="imp110C" class="tiny muted"></div><div class="row rc169" id="imp110R"></div></div>
    <div id="imp110L"></div>
    <div class="row ft169"><button type="button" class="lk169" data-imdopa110="1">🍬 대신할 것 보기</button></div>
    <details class="im110s ft169d"><summary class="small">⚙ 보상 수치</summary>
      <div class="kv" style="margin-top:6px"><label>적기 보상 XP<input type="number" min="0" max="10" data-imc110="rx" value="${c.rx}"></label><label>하루 몇 번까지 보상<input type="number" min="0" max="20" data-imc110="max" value="${c.max}"></label>
        <label>기다리는 시간(분)<input type="number" min="5" max="60" data-imc110="wait" value="${c.wait}"></label><label>대신하기 보상 XP<input type="number" min="0" max="10" data-imc110="sw" value="${c.sw}"></label>
        <label>대신하기 하루 몇 번까지 XP<input type="number" min="0" max="10" data-imc110="swmax" value="${c.swmax}"></label><label>아낀 돈 → 골드(몇 원마다 1G, 0=끔)<input type="number" min="0" max="5000" data-imc110="gr" value="${c.gr}"></label></div>
      <label class="tiny" style="display:block;margin-top:6px">든든하게 먹을 것(쉼표로 나눠요)<input type="text" data-imt110="fill" value="${esc(c.fill.join(', '))}" maxlength="80"></label>
      <label class="tiny" style="display:block;margin-top:6px">🍰 먹고 싶을 때 대신할 것(한 줄에 하나, 뒤에 금액을 적으면 아낀 돈을 셈해요 예: 라면 하나 3000)<textarea rows="3" data-imt110="altf">${esc(altTxt110(c.alts.f))}</textarea></label>
      <label class="tiny" style="display:block;margin-top:6px">🛍 사고 싶을 때 대신할 것('보상함'이 들어가면 보상함에 적어 줘요)<textarea rows="2" data-imt110="altb">${esc(altTxt110(c.alts.b))}</textarea></label>
      <label class="tiny" style="display:block;margin-top:6px">내 기준(한 줄에 하나 · 이름 뒤에 금액) — 쓴 돈이 이것의 몇 개 값인지 보여 줘요<textarea rows="6" data-imt110="units">${esc(altTxt110(c.units))}</textarea></label>
      <div class="kv" style="margin-top:6px"><label>골드 1G = 몇 원(보상함 환산)<input type="text" inputmode="numeric" data-cm111="1" data-imc110="won" value="${cm110(c.won)}"></label></div>
      <p class="tiny muted" style="margin:6px 0 0">확정 보상은 카드 점수 그대로예요 — ${IK110.f[0]} ${af?`<b>${esc(af.name)}</b> 카드`:`(야식·폭식 '참았다' 카드가 없어서 기본 ${pvTxt110(pv110('f'))})`} · ${IK110.b[0]} ${ab?`<b>${esc(ab.name)}</b> 카드`:`(충동구매 '참았다' 카드가 없어서 기본 ${pvTxt110(pv110('b'))})`}. 점수는 편집 → 행동에서 바꿔요. 먹었어요·샀어요는 점수를 깎지 않고 기록만 남아요.</p></details>`);
  redraw110()};
/* ---- 달력 동작 ---- */
addEventListener('click',e=>{if(!(sheetCtx&&sheetCtx.imp110))return;const T=e.target;if(!T||!T.closest)return;let b;const done=()=>{e.preventDefault();e.stopPropagation()};
  if((b=T.closest('[data-d169]'))){done();const k=b.dataset.d169;IM169.sel=k;if(IM169.mo&&k.slice(0,7)!==(IM169.anchor||k).slice(0,7))IM169.anchor=k;redraw110();return}
  if((b=T.closest('[data-i169f]'))){done();IM169.f=b.dataset.i169f;redraw110();return}
  if((b=T.closest('[data-i169]'))){done();const a=b.dataset.i169,td=gk76(),an=IM169.anchor||td;
    if(a==='mode'){IM169.mo=!IM169.mo;IM169.anchor=IM169.sel||td}
    else if(a==='today'){IM169.sel=td;IM169.anchor=td}
    else{const d=a==='next'?1:-1;if(IM169.mo){const y=+an.slice(0,4),m=+an.slice(5,7)-1+d;const dt=new Date(Date.UTC(y,m,1));const k=dt.getUTCFullYear()+'-'+String(dt.getUTCMonth()+1).padStart(2,'0')+'-01';if(k<=td.slice(0,8)+'01')IM169.anchor=k}
      else{const k=addDays(weekStart(an),7*d);if(k<=td)IM169.anchor=k}}
    redraw110();return}
},true);
})();
