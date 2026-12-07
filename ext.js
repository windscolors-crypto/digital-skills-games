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
  function fix(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var n=wrap(a.href);if(n!==a.href)a.href=n;}
  document.addEventListener("click",fix,true);
  document.addEventListener("auxclick",fix,true);
  document.addEventListener("contextmenu",fix,true);
  var wo=window.open;window.open=function(u){var a=[].slice.call(arguments);a[0]=wrap(u);return wo.apply(window,a);};

  function banner(){
    var old=document.getElementById("dsg-out");if(old)old.remove();
    var o=get();if(!o)return;
    var b=document.createElement("div");b.id="dsg-out";b.dir="rtl";
    b.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#1B6CA8;color:#fff;border-radius:12px;padding:8px 12px;font:600 14px/1.5 Tahoma,sans-serif;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:0 4px 14px rgba(0,0,0,.25)";
    var t=document.createElement("span");t.textContent="📵 من خارج تيمز: تُرسل نتائجك باسم "+(o.n||"")+" ("+o.id+")";
    var x=document.createElement("button");x.textContent="إلغاء";
    x.style.cssText="background:#fff;color:#1B6CA8;border:0;border-radius:8px;padding:4px 10px;font:700 13px Tahoma,sans-serif;cursor:pointer";
    x.onclick=function(){if(x.dataset.a){set(null);banner();return;}x.dataset.a=1;x.textContent="اضغطي مرة ثانية للتأكيد";};
    b.append(t,x);document.body.append(b);
  }
  window.DSG_OUTSIDE={get:get,set:function(o){set(o);banner();},wrap:wrap};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner);else banner();
})();
