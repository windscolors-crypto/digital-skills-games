/* وضع «الزميلة الداعمة»: يصل من رابط ?sup=رقم&supn=اسم، ويضيف [داعمة رقم] إلى الأسماء في الإرسال */
(function(){
  var SK="dsg:sup";
  try{var q=new URLSearchParams(location.search),si=q.get("sup");if(/^\d{7}$/.test(si||""))sessionStorage.setItem(SK,JSON.stringify({id:si,n:(q.get("supn")||"").slice(0,60)}));}catch(e){}
  function sget(){try{var o=JSON.parse(sessionStorage.getItem(SK)||"null");return o&&/^\d{7}$/.test(o.id)?o:null;}catch(e){return null;}}
  var A_NM="r7ab483cd2eeb4108a9207e81115eef5d",B_CODE="r5fcb6c37d72c494ea4afd2dda3eabe41";
  function addSup(href){
    var o=sget();if(!o||typeof href!=="string")return href;
    try{
      var u=new URL(href,location.href);
      if(!/(^|\.)forms\.(cloud\.microsoft|office\.com)$/.test(u.hostname))return href;
      var tag="[داعمة "+o.id+"]",p=u.searchParams;
      if(p.has(A_NM)){var v=p.get(A_NM)||"";if(v.indexOf(tag)<0)p.set(A_NM,(v+" "+tag).trim());}
      else if(p.has(B_CODE)){var c=(p.get(B_CODE)||"").split("|");if(c.length>=10&&c[6].indexOf(tag)<0){c[6]=(c[6]+" "+tag).trim();p.set(B_CODE,c.join("|"));}}
      else return href;
      return u.toString();
    }catch(e){return href;}
  }
  window.DSG_SUP={get:sget,add:addSup,clear:function(){try{sessionStorage.removeItem(SK)}catch(e){}}};
  function sbanner(){
    var o=sget(),old=document.getElementById("dsg-sup");if(old)old.remove();if(!o)return;
    var b=document.createElement("div");b.id="dsg-sup";b.dir="rtl";
    b.style.cssText="position:relative;z-index:5;background:#2E7D32;color:#fff;padding:6px 12px;font:600 14px/1.6 Tahoma,sans-serif;display:flex;gap:10px;align-items:center;justify-content:space-between";
    var t=document.createElement("span");t.textContent="🤝 الزميلة الداعمة: "+(o.n||o.id)+" — الطالبة تلعب وتجيب وحدها، والداعمة تشرح فقط (لا تكتبي اسمها في اللعبة)";
    var x=document.createElement("button");x.textContent="إنهاء";x.style.cssText="background:#fff;color:#2E7D32;border:0;border-radius:8px;padding:4px 10px;font:700 13px Tahoma,sans-serif;cursor:pointer";
    x.onclick=function(){window.DSG_SUP.clear();sbanner();};
    b.append(t,x);document.body.prepend(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sbanner);else sbanner();
})();
/* وضع «أنا من خارج تيمز»: يحوّل روابط إرسال النتائج إلى نموذج لا يحتاج تسجيل دخول، ويضيف رقم الطالبة */
(function(){
  var KEY="dsg:outside";
  var C={url:"https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUNzA5UDkzQ1VBUkg4VjlEVEdNWDlLSlozVC4u",f:"r5ae866e60df64f50859a4a590d030660"};
  var KNOWN={
    "QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUODg0S1M1VFZINFczWVlRTThRQUNHRFhIMy4u":"A",
    "QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUQzFUN1k1OEI2S1Y5NlozQ05MMVVGT1JPMy4u":"B",
    "QoWSx2QeIUimYh4GU_yQCXkPYNJN8CJDkPMMgh2Vy6tUN0NBSkdIUE9OWFBJQTFMM1EwUkJUVkNISS4u":"P"
  };
  function get(){try{var o=JSON.parse(localStorage.getItem(KEY)||"null");return o&&/^\d{7}$/.test(o.id)?o:null;}catch(e){return null;}}
  function set(o){try{o?localStorage.setItem(KEY,JSON.stringify(o)):localStorage.removeItem(KEY);}catch(e){}}
  function wrap(href){
    var o=get();if(!o||typeof href!=="string")return href;
    try{
      var u=new URL(href,location.href);
      if(!/(^|\.)forms\.(cloud\.microsoft|office\.com)$/.test(u.hostname))return href;
      var k=KNOWN[u.searchParams.get("id")];if(!k)return href;
      var parts=[];u.searchParams.forEach(function(v,n){if(n!=="id")parts.push(n+"="+String(v).replace(/\n/g," "));});
      var code="OUT1|"+o.id+"|"+k+"\n"+parts.join("\n");
      return C.url+"&"+C.f+"="+encodeURIComponent(code);
    }catch(e){return href;}
  }
  /* سجلّ الإرسال على هذا الجهاز — تقرؤه صفحة النتائج */
  var LOG="dsg:sentlog",last=0;
  function logSend(href){
    try{
      var u=new URL(href,location.href);
      if(!/(^|\.)forms\.(cloud\.microsoft|office\.com)$/.test(u.hostname))return;
      var k=KNOWN[u.searchParams.get("id")];if(!k||Date.now()-last<1500)return;last=Date.now();
      var p=u.searchParams,e={t:Date.now(),g:document.title.slice(0,70),k:k};
      if(k==="A"){e.l=p.get("r637b4343d36345e19e3a438ac27566ff")||"";e.s=p.get("r97c591a829f04904ae5e01e4870c0ba0")||"";e.n=(p.get("r7ab483cd2eeb4108a9207e81115eef5d")||"").slice(0,60);}
      else if(k==="B"){var c=(p.get("r5fcb6c37d72c494ea4afd2dda3eabe41")||"").split("|");e.l=c[1]?"المستوى "+c[1]:"";e.s=c[2]&&c[3]?c[2]+" / "+c[3]:"";e.n=(c[6]||"").slice(0,60);}
      else e.l="اللغز";
      var o=get();if(o)e.o=o.id;
      var a=[];try{a=JSON.parse(localStorage.getItem(LOG)||"[]")}catch(x){}
      a.unshift(e);localStorage.setItem(LOG,JSON.stringify(a.slice(0,40)));
    }catch(x){}
  }
  function fix(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;if(window.DSG_SUP){var sh=window.DSG_SUP.add(a.href);if(sh!==a.href)a.href=sh;}if(e.type==="click"||e.type==="auxclick")logSend(a.href);var n=wrap(a.href);if(n!==a.href)a.href=n;}
  document.addEventListener("click",fix,true);
  document.addEventListener("auxclick",fix,true);
  document.addEventListener("contextmenu",fix,true);
  var wo=window.open;window.open=function(u){var a=[].slice.call(arguments);if(window.DSG_SUP)u=window.DSG_SUP.add(u);logSend(u);a[0]=wrap(u);return wo.apply(window,a);};

  function banner(){
    var old=document.getElementById("dsg-out");if(old)old.remove();
    var o=get();if(!o)return;
    var b=document.createElement("div");b.id="dsg-out";b.dir="rtl";
    b.style.cssText="position:relative;z-index:5;margin:0;background:#1B6CA8;color:#fff;border-radius:0;padding:6px 12px;font:600 14px/1.5 Tahoma,sans-serif;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:none";
    var t=document.createElement("span");t.textContent="📵 من خارج تيمز: تُرسل نتائجك باسم "+(o.n||"")+" ("+o.id+")";
    var x=document.createElement("button");x.textContent="إلغاء";
    x.style.cssText="background:#fff;color:#1B6CA8;border:0;border-radius:8px;padding:4px 10px;font:700 13px Tahoma,sans-serif;cursor:pointer";
    x.onclick=function(){if(x.dataset.a){set(null);banner();return;}x.dataset.a=1;x.textContent="اضغطي مرة ثانية للتأكيد";};
    b.append(t,x);document.body.prepend(b);
  }
  window.DSG_OUTSIDE={get:get,set:function(o){set(o);banner();},wrap:wrap};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner);else banner();
})();
