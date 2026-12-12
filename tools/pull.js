/* يُشغَّل في تبويب forms.cloud.microsoft (حساب R.EYADAH). يقرأ الردود بعد CUTOFF ويُخرج تحديثات مضغوطة.
   المخرَج: window.__UPD = "id:gi:li:pct:o;..."  (o=1 من حسابها، 0 مع زميلة)  و window.__STAT */
(async()=>{
const CUTOFF=window.__CUTOFF||"2026-12-07T18:00:00Z";
const FA="QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUODg0S1M1VFZINFczWVlRTThRQUNHRFhIMy4u",FB="QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUQzFUN1k1OEI2S1Y5NlozQ05MMVVGT1JPMy4u",FC="QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUNzA5UDkzQ1VBUkg4VjlEVEdNWDlLSlozVC4u";
const Q={sec:"r43e5b2ed34e345e1ba30786b608224df",lvl:"r637b4343d36345e19e3a438ac27566ff",sc:"r97c591a829f04904ae5e01e4870c0ba0",nm:"r7ab483cd2eeb4108a9207e81115eef5d",code:"r5fcb6c37d72c494ea4afd2dda3eabe41",out:"r5ae866e60df64f50859a4a590d030660"};
const html=await (await fetch("https://windscolors-crypto.github.io/digital-skills-games/results.html?t="+Date.now())).text();
const R={};html.match(/id="d"[^>]*>([\s\S]*?)<\//)[1].trim().split(/\s+/).forEach(t=>{const m=t.match(/^(\d{7})(\d{1,2})([أبج])[0-9A-Za-z]+(?:-[\d.]+)?~([^~]+)/);if(m)R[m[1]]={g:+m[2],n:m[4].replace(/_/g," ")};});
const N=s=>String(s||"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/["'ًّ-ْ]/g,"").replace(/عبد ال/g,"عبدال").replace(/ابو /g,"ابو").replace(/\s+/g," ").trim();
const RN=Object.entries(R).map(([id,r])=>[id,r.g,N(r.n).split(" ")]);
function match(name,g){const t=N(name).split(" ").filter(Boolean);if(t.length<2)return null;let best=null,bs=0;for(const [id,gg,u] of RN){if(gg!==g||u[0]!==t[0])continue;let sc=1;t.slice(1).forEach(w=>{if(u.slice(1).includes(w))sc++});if(sc>bs){bs=sc;best=id}}return bs>=2?best:null;}
function splitNames(s){return String(s||"").split(/\s+و\s*|\s*[&+،,]\s*|\s+و(?=[^ ]{2,}\s)/).map(x=>x.trim()).filter(x=>x.length>2);}
const AR=s=>String(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const gradeOf=s=>{s=AR(s);if(/السابع|سابع|\b7/.test(s))return 7;if(/الثامن|ثامن|\b8/.test(s))return 8;if(/التاسع|تاسع|\b9/.test(s))return 9;if(/العاشر|عاشر|\b10/.test(s))return 10;return 0;};
const BMAP={G7L12:[7,1],G7L34:[7,2],G7U2L1:[7,3],G7U2L26:[7,4],G8L12:[8,2],G8U2L1:[8,3],G8U2L25:[8,4],G9L12:[9,1],G9L34:[9,2],G9SR1:[9,3],G9U2L1:[9,4],G9U2L24:[9,5],G10L12:[10,1],G10L34:[10,2],G10U2L1:[10,3],G10U2L27:[10,4]};
const PRE=[["مختبر بيانات الجليل: التقرير الختامي",10,0],["مختبر بيانات الجليل",10,2],["حصن الكرمل: الجولة الختامية",9,0],["حصن الكرمل الرقمي",9,2],["ميناء يافا",7,0],["دار البرمجيات في عكّا",7,2],["ورشة الزيتونة الختامية",8,1],["ورشة الإصلاح",8,0]];
const L12A={7:1,8:2,9:1,10:1};
const LVW=[["الرابع",3],["الثالث",2],["التحدي",2],["الثاني",1],["الأول",0]];
const SUPRE=/\[داعمة\s*(\d{7})\]/;const SUP={};const supOf=t=>{const m=String(t||'').match(SUPRE);return m?m[1]:null};const unsup=t=>String(t||'').replace(/\[داعمة\s*\d{7}\]/g,' ');
const out={};let st={A:0,B:0,C:0,bad:0,skip:0,rec:0};
function credit(g,gi,li,pct,owner,names,sup){pct=Math.max(0,Math.min(100,pct));if(!(pct>0))return;st.rec++;
 if(sup&&owner&&sup!==owner){const k=sup+':'+owner+':'+g+':'+gi+':'+li;if(!SUP[k]||pct>SUP[k])SUP[k]=Math.round(pct);}
 const got=new Set();if(owner&&R[owner]&&R[owner].g===g){put(owner,gi,li,pct,1);got.add(owner);}
 names.forEach(n=>{const id=match(n,g);if(id&&!got.has(id)){put(id,gi,li,pct,0);got.add(id);}});}
function put(id,gi,li,pct,o){const k=id+":"+gi+":"+li,c=out[k];if(!c||pct>c[0]||(pct===c[0]&&o>c[1]))out[k]=[pct,o];}
function doA(a,owner){let lv=(a.lvl||"").trim();if(/امتحان|تعويض|النهائي/.test(lv))return;let g=gradeOf(a.sec),gi=-1;
 for(const [p,gg,ii] of PRE){if(lv.indexOf(p)===0){g=gg;gi=ii;lv=lv.slice(p.length).replace(/^\s*[—:-]\s*/,"");break;}}
 if(gi<0){if(/^(المستوى|مستوى)/.test(lv)&&g){gi=L12A[g];}else{st.skip++;return;}}
 const head=lv.split("—")[0];let li=-1;for(const [w,i] of LVW){if(head.indexOf(w)>=0){li=i;break;}}
 if(li<0){st.skip++;return;}
 const m=AR(a.sc).match(/([\d.]+)\s*\/\s*([\d.]+)/);if(!m){st.skip++;return;}
 credit(g,gi,li,100*parseFloat(m[1])/parseFloat(m[2]),owner,splitNames(unsup(a.nm)),supOf(a.nm));}
function doB(code,owner){const f=String(code||"").split("|");if(f.length<10){st.skip++;return;}
 const [game,lvn,best,max,secs,tries,names,cls,names2,chk]=f;const map=BMAP[game];if(!map){st.skip++;return;}
 const gnum=+(game.replace(/\D/g,""));const c=((+best)*7919+(+secs)*104+(+tries)*31+(+max)*17+(+lvn)*101+gnum*1009+52813)%99991;
 if(c!==+chk){st.bad++;return;}
 const nm=splitNames(unsup(names)).concat(splitNames(unsup(names2)));credit(map[0],map[1],(+lvn)-1,100*(+best)/(+max),owner,nm,supOf(names)||supOf(names2));}
async function all(id){let r=[],skip=0;while(true){const j=await (await fetch(`/formapi/api/forms('${id}')/responses?$top=500&$skip=${skip}`,{headers:{accept:"application/json"}})).json();const v=j.value||[];r=r.concat(v);if(v.length<500)break;skip+=500;}return r.filter(x=>(x.submitDate||"")>=CUTOFF);}
const ans=x=>{const a={};JSON.parse(x.answers||"[]").forEach(q=>a[q.questionId]=String(q.answer1||"").replace(/\+/g," "));return a;};
const own=x=>{const m=String(x.responder||"").match(/^(\d{7})@/);return m?m[1]:null;};
for(const x of await all(FA)){st.A++;const a=ans(x);doA({sec:a[Q.sec],lvl:a[Q.lvl],sc:a[Q.sc],nm:a[Q.nm]},own(x));}
for(const x of await all(FB)){st.B++;const a=ans(x);doB(a[Q.code],own(x));}
for(const x of await all(FC)){st.C++;const a=ans(x);const t=String(a[Q.out]||"").split("\n");const h=t[0].split("|");if(h[0]!=="OUT1"||!R[h[1]]){st.skip++;continue;}
 const p={};t.slice(1).forEach(l=>{const i=l.indexOf("=");if(i>0)p[l.slice(0,i)]=l.slice(i+1);});
 if(h[2]==="B")doB(p[Q.code],h[1]);else if(h[2]==="A")doA({sec:p[Q.sec],lvl:p[Q.lvl],sc:p[Q.sc],nm:p[Q.nm]},h[1]);}
window.__UPD=Object.entries(out).map(([k,v])=>k+":"+Math.round(v[0])+":"+v[1]).join(";");
window.__SUP=Object.entries(SUP).map(([k,v])=>k+':'+v).join(';');
window.__STAT=JSON.stringify(st)+" updates="+Object.keys(out).length+" len="+window.__UPD.length;
})();
