(function(){const api=window.__mockApi;let ix=0;
const wrapQ=q=>{const o=Object.assign({},q);
 o.onSnapshot=function(next,err,opt){const my=++ix;const d1=20+my*15,d2=500+my*350;let timer=0;
  const un=q.onSnapshot.call(q,s=>{ /* real data later */ },()=>{}) ; un&&un();
  // cache pass then server pass
  let sub;
  const first=()=>{const un2=q.onSnapshot.call(q,s=>{const c=Object.assign({},s);c.metadata={fromCache:true};next(c);un2&&un2();},err,opt)};
  setTimeout(first,d1);
  setTimeout(()=>{sub=q.onSnapshot.call(q,s=>{const c=Object.assign({},s);c.metadata={fromCache:false};next(c)},err,opt)},d2);
  return()=>{sub&&sub()}};
 for(const k of ['where','orderBy','limit'])if(q[k])o[k]=(...a)=>wrapQ(q[k](...a));
 if(q.doc)o.doc=i=>wrapQ(q.doc(i));
 if(q.collection)o.collection=i=>wrapQ(q.collection(i));
 return o};
const db=api.db;api.db={doc:p=>wrapQ(db.doc(p)),collection:p=>wrapQ(db.collection(p))};})();
