/* ================= v13.176 (w239): 자연어 입력 전체 강화 (사용자 12/15 '시간 입력이 더 간단했으면 · 캘린더에서 ^리스트가 안 되는 듯 · 자연어 훨씬 강화') =================
   · 시간: `10-3`·`10~3`·`10:00-15:00`·`10~15시`(앞은 시작·뒤는 끝, 1~7시는 오후) · `3pm`·`10:30am` · `한 시간`·`두 시간 반`·`1시간 반`·`반시간` · `1h`·`90min`
   · 날짜: `일주일 뒤`·`이틀 뒤`·`2주 뒤`·`3달 뒤` · `다음달 5일`·`다음달 말`·`월말` · `금 3시`·`이번주 금`(요일 한 글자, 시각이 같이 있을 때만) · `내일 저녁`(→19:00)·`오늘 아침`(08:00)·`점심`(12:00)·`밤`(21:00)
   · 기준 날짜: 할 일 → 내일 칸·홈 날짜 보기·캘린더 날짜 카드에서 `3시 회의`처럼 날짜 말이 없으면 그 칸의 날짜로(전엔 오늘로 들어갔음). 미리보기도 같게.
   · ^목록: 같은 글자가 여럿이면 이름이 같은 것 › 앞글자가 같은 것 › 포함하는 것 · 캘린더 날짜 창(`cal58Add`)·빠른 추가 창(`qa60i`)에도 ^ # ! 자동완성 · @영역·%관리 자동완성
   · 미리보기: ⏱ 칩에 끝나는 시각(`⏱ 5시간 · ~15:00`) · 없는 목록은 칩에 `＋새 목록 X`(w179)
   규칙: 모든 변환은 parseQuick 맨 바깥 감쌈에서 글자를 알아듣는 말로 바꿔 안쪽(v5a·v5n·w71·…)에 넘김 — 안쪽 파서는 안 고침. */
(function(){
const TOD={아침:'08:00',점심:'12:00',저녁:'19:00',밤:'21:00',새벽:'05:00'};
const KN={'한':1,'두':2,'세':3,'네':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9,'열':10};
const DAYW={'일주일':7,'이틀':2,'사흘':3,'나흘':4,'닷새':5,'엿새':6,'이레':7,'열흘':10,'보름':15};
const DATEW=/오늘|내일|모레|글피|요일|\d\s?월|\d\/\d|\d\s?일|뒤|후|주말|다음\s?주|담주|이번\s?주|매주|매일|매월|매달|매년|마다|평일|격주|주\s?\d\s?[회번]|다음\s?달|이번\s?달|월말|말일/;
const NOREP=/매주|격주|마다|매일|평일|주말|매월|매달|매년|주\s?\d\s?[회번]/;
const nz=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const lastDay=(y,m)=>new Date(y,m,0).getDate();
function addMonths(k,n){let[y,m,d]=k.split('-').map(Number);m+=n;y+=Math.floor((m-1)/12);m=((m-1)%12+12)%12+1;return ymd(y,m,Math.min(d,lastDay(y,m)))}
var NLB239=null;
/* 입력칸이 어느 날짜 칸에 붙어 있는지(날짜 말이 없을 때 '3시' 같은 말의 날짜) */
function ctxBase(){try{const a=document.activeElement,id=a&&a.id;
  if(id==='tAdd'){return ((C.ui.tasks||{}).sel==='tomorrow')?addDays(dateKey(),1):null}
  if(id==='htAdd'){const d=window.HDAY223&&window.HDAY223();return d||null}
  if(id==='calAdd'&&ui.calSel)return ui.calSel}catch(e){}return null}
function pre(raw,td,info){
  let s=' '+raw+' ';
  // 3pm · 10:30am
  s=s.replace(/(^|\s)(\d{1,2})(?::(\d{2}))?\s?(am|pm|a\.m\.|p\.m\.)(?=\s)/gi,(m,a,h,mi,ap)=>a+(/^p/i.test(ap)?'오후':'오전')+' '+(+h)+'시'+(mi&&+mi?' '+(+mi)+'분':''));
  // 10-3 · 10~3 · 10:00-15:00 (숫자만 있는 시각 범위) · 10~15시
  s=s.replace(/(^|\s)(\d{1,2})(?::(\d{2}))?\s?[-~–]\s?(\d{1,2})(?::(\d{2}))?(?=\s)/g,(m,a,h1,m1,h2,m2)=>{h1=+h1;h2=+h2;if(h1>24||h2>24||(h1===h2&&!m1&&!m2))return m;
    const t=(h,mi)=>h+'시'+(mi&&+mi?' '+(+mi)+'분':'');return a+t(h1,m1)+'~'+t(h2,m2)});
  s=s.replace(/(^|\s)(\d{1,2})\s?[-~–]\s?(\d{1,2})\s?시(?=\s)/g,(m,a,h1,h2)=>(+h1>24||+h2>24)?m:a+(+h1)+'시~'+(+h2)+'시');
  // 걸리는 시간
  s=s.replace(/(^|\s)(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s?시간(\s?반)?(?=\s)/g,(m,a,k,half)=>a+KN[k]+'시간'+(half?' 30분':''));
  s=s.replace(/(^|\s)(\d+)\s?시간\s?반(?=\s)/g,(m,a,n)=>a+n+'시간 30분');
  s=s.replace(/(^|\s)반\s?시간(?=\s)/g,(m,a)=>a+'30분');
  s=s.replace(/(^|\s)(\d+(?:\.\d)?)\s?(?:h|hr|hrs|hour|hours)(?=\s)/gi,(m,a,n)=>a+n+'시간');
  s=s.replace(/(^|\s)(\d+)\s?(?:min|mins|minutes?)(?=\s)/gi,(m,a,n)=>a+n+'분');
  // 며칠·몇 주·몇 달 뒤
  s=s.replace(/(^|\s)(일주일|이틀|사흘|나흘|닷새|엿새|이레|열흘|보름)\s?(?:뒤|후)(?=\s)/g,(m,a,w)=>a+DAYW[w]+'일 뒤');
  s=s.replace(/(^|\s)(\d+)\s?주(?:일)?\s?(?:뒤|후)(?=\s)/g,(m,a,n)=>a+(+n*7)+'일 뒤');
  s=s.replace(/(^|\s)(\d+)\s?(?:달|개월)\s?(?:뒤|후)(?=\s)/g,(m,a,n)=>{const d=addMonths(td,+n);return a+(+d.slice(5,7))+'월 '+(+d.slice(8))+'일'});
  // 다음달 5일 · 다음달 말 · 이번달 말 · 월말
  s=s.replace(/(^|\s)(다음\s?달|담달|이번\s?달|이달)\s?(?:(\d{1,2})일|(말일|월말|말))(?=\s)/g,(m,a,w,dd,end)=>{
    const next=/다음|담/.test(w),b=addMonths(td.slice(0,8)+'01',next?1:0),[y,mo]=b.split('-').map(Number),day=dd?Math.min(+dd,lastDay(y,mo)):lastDay(y,mo),k=ymd(y,mo,day);
    if(!next&&k<td)return m;return a+mo+'월 '+day+'일'});
  s=s.replace(/(^|\s)(?:월말|말일)(?=\s)/g,(m,a)=>{const[y,mo]=td.split('-').map(Number);return a+mo+'월 '+lastDay(y,mo)+'일'});
  // 요일 한 글자
  s=s.replace(/(^|\s)(이번\s?주|다음\s?주|담주|다다음\s?주)\s?([월화수목금토일])(?=\s)/g,(m,a,p,d)=>a+p+' '+d+'요일');
  if(!NOREP.test(s)&&/\d\s?시|\d:\d\d/.test(s))s=s.replace(/(^|\s)([월화수목금토])(?=\s)/g,(m,a,d)=>a+d+'요일');
  // 내일 저녁 · 오늘 아침 (시각이 따로 있으면 그대로 둠)
  s=s.replace(/(^|\s)((?:오늘|내일|모레|글피|[월화수목금토일]요일))\s?(아침|점심|저녁|밤|새벽)(?=\s)(?!\s*\d)/g,(m,a,d,w)=>{info.tod=TOD[w];return a+d+' '});
  return s.replace(/\s{2,}/g,' ').trim()}
function bestList(q){q=nz(q);if(!q)return null;const L=(typeof C!=='undefined'&&C.lists)||[],cnt={};
  try{Object.values(TASKS).forEach(t=>{const k=t.list||'inbox';cnt[k]=(cnt[k]||0)+1})}catch(e){}
  const sc=l=>{const n=nz(l.name);return n===q?0:n.startsWith(q)?1:n.includes(q)?2:9};
  const c=L.map(l=>({l,s:sc(l)})).filter(x=>x.s<9).sort((a,b)=>a.s-b.s||(cnt[b.l.id]||0)-(cnt[a.l.id]||0));
  return c.length?c[0].l:null}
parseQuick=(function(prev){return function(raw,o){
  if(typeof raw!=='string')return prev.apply(this,arguments);
  try{o=o||{};const info={},hasDate=DATEW.test(raw),bd=(typeof BD132!=='undefined'&&BD132)||null;
    const ctx=NLB239||ctxBase();
    if(!o.baseDate&&!bd&&ctx&&!hasDate)o=Object.assign({},o,{baseDate:ctx});
    const td=o.baseDate||bd||dateKey();
    const s=pre(raw,td,info),p=prev.call(this,s,o);
    if(info.tod&&!p.time){p.time=info.tod;if(!p.due)p.due=td}
    const lm=raw.match(/(^|\s)[\^~]([^\s]+)/);
    if(lm){const l=bestList(lm[2]);if(l){p.list=l.id;delete p.listName}}
    return p}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(parseQuick);
addTaskFrom=(function(prev){return function(raw,o){const was=NLB239;
  try{if(o&&o.due&&!(typeof BD132!=='undefined'&&BD132))NLB239=o.due}catch(e){}
  try{return prev.apply(this,arguments)}finally{NLB239=was}}})(addTaskFrom);
parseChips=(function(prev){return function(p){let h=prev.apply(this,arguments);
  try{if(p&&p.time&&p.dur){const[hh,mm]=p.time.split(':').map(Number),e=hh*60+mm+p.dur,tx='⏱ '+esc(durTxt(p.dur));
    if(h.includes(tx))h=h.replace(tx,tx+' · ~'+hm(e%1440)+(e>=1440?' (다음 날)':''))}}catch(e){console.error(e)}
  return h}})(parseChips);
/* ---- 자동완성: 캘린더 날짜 창·빠른 추가 창에도 ^ # ! · @영역 · %관리 ---- */
['cal58Add','qa60i'].forEach(k=>{if(!AC_IDS.includes(k))AC_IDS.push(k)});
acCompute=(function(prev){return function(inp){
  const v=inp.value,pos=inp.selectionStart??v.length,before=v.slice(0,pos),m=before.match(/(^|\s)([@%])([^\s]*)$/);
  if(m){const sym=m[2],q=nz(m[3]);let items=[];AC.from=pos-m[3].length-1;AC.to=pos;AC.whole=false;
    if(sym==='@')items=C.areas.filter(a=>!q||nz(a.name).includes(q)).map(a=>({label:'🧭 '+a.name,ins:'@'+a.name.replace(/\s+/g,'')}));
    else items=[['%','관리 (주기는 알아서)'],['%7','7일마다'],['%14','14일마다'],['%30','30일마다']].filter(x=>!q||x[0].slice(1).startsWith(m[3])).map(x=>({label:'🧽 '+x[0]+' · '+x[1],ins:x[0]}));
    AC.items=items.slice(0,8);AC.sel=0;AC.inp=inp;acDraw();return}
  prev.apply(this,arguments);
  try{if(inp.id==='cal58Add'&&AC.whole){AC.items=[];acDraw();return}
    const tk=before.match(/(^|\s)([~^#!][^\s]*)$/);   // 이미 다 친 말(^atelier)이면 Enter는 고르기가 아니라 추가
    if(tk&&!AC.whole&&AC.items.length&&AC.items.some(it=>it.ins===tk[2]||(tk[2][0]==='~'&&it.ins==='^'+tk[2].slice(1)))){AC.items=[];acDraw();return}
    const lm=before.match(/(^|\s)[\^~]([^\s]*)$/);
    if(lm&&AC.items.length&&!AC.whole){const q=nz(lm[2]),cnt={};Object.values(TASKS).forEach(t=>{const k=t.list||'inbox';cnt[k]=(cnt[k]||0)+1});
      const idOf=it=>{const l=C.lists.find(x=>('^'+(nz(x.name)||x.name))===it.ins);return l?l.id:null};
      const sc=it=>{const n=it.ins.slice(1);return n===q?0:n.startsWith(q)?1:2};
      AC.items=AC.items.map((it,i)=>({it,i,s:sc(it),c:cnt[idOf(it)]||0})).sort((a,b)=>a.s-b.s||b.c-a.c||a.i-b.i).map(x=>x.it);AC.sel=0;acDraw()}}catch(e){console.error(e)}
}})(acCompute);
})();
