/* الخولاجي القبطي الدراسي — قسم مستقل عن القداس. الترجمة الحرفية مسوّدة (cop-data.js مولَّد من tools/cop-lit.txt). */
(function(){
var K=window.KH,DT=window.KS_DATA||{},CD=(window.KCOP_DATA||{}),CDd=CD.d||{};
if(!K)return;
var esc=K.esc;
var css='.kc-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:8px 0;position:sticky;top:0;z-index:5}'
+'.kc-bar label{display:flex;align-items:center;gap:4px;font-size:.85rem;color:var(--ink);white-space:nowrap}'
+'.kc-sec.kc-dim{opacity:.55}.kc-only{display:flex;gap:6px;align-items:center;font-size:.85rem;color:var(--ink);margin:2px 4px}.kc-fold{display:block;width:100%;margin:8px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--mute);cursor:pointer}'
+'.kc-st{margin:14px 0 4px;color:var(--acc);font-weight:700}'
+'.kc-sec{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:5px 0;cursor:pointer}'
+'.kc-sec b{flex:1;font-weight:600}.kc-sec small{color:var(--mute)}'
+'.kc-tbl{margin-top:6px}.kc-row{border-bottom:1px solid var(--line);padding:8px 0;cursor:pointer}.kc-row.kc-on{background:color-mix(in srgb,var(--acc) 22%,transparent);border-radius:8px}.kc-cols{display:flex;direction:ltr;gap:10px}.kc-cell{flex:1;min-width:0}.kc-lc{text-align:left;padding:0 8px 0 10px;border-right:1px solid var(--line)}.kc-rc{direction:rtl;text-align:right;padding-inline-end:10px}.kc-tbl .kc-row .kc-cop{font-size:1.05rem;line-height:1.8}.kc-row .kc-who{display:inline-block;font-size:.7rem;color:var(--mute);border:1px solid var(--line);border-radius:8px;padding:0 6px;margin-bottom:3px}.kc-row .kc-w{direction:rtl;margin-top:6px}.kc-play{display:block;width:100%;margin:6px 0}'
+'.kc-pc{background:var(--card2,var(--card));border:1px solid var(--line);border-radius:10px;margin:6px 0 6px 0;overflow:hidden}'
+'.kc-pc>summary,.kc-hd{padding:8px 12px;cursor:pointer;display:flex;gap:8px;align-items:center;list-style:none}'
+'.kc-pc>summary::-webkit-details-marker{display:none}'
+'.kc-pc .kc-who{font-size:.72rem;color:var(--mute);border:1px solid var(--line);border-radius:8px;padding:0 6px}'
+'.kc-ttl{flex:1;min-width:0}.kc-pv{display:block;color:var(--mute);font-size:.8rem;margin-top:2px}.kc-pc .kc-first{display:block;direction:ltr;text-align:left;font-family:CopticNoto,serif}'
+'.kc-bd{padding:6px 12px 12px;border-top:1px solid var(--line)}'
+'.kc-tbl [hidden]{display:none!important}'
+'.kc-tbl .kc-cop{direction:ltr;text-align:left;font-family:CopticNoto,serif;font-size:1.25rem;line-height:1.9;color:var(--c-cop,var(--cop,var(--ink)))}'
+'.kc-tbl .kc-tr{color:var(--c-tr,var(--mute));line-height:1.9;margin:4px 0}'
+'.kc-tbl .kc-lit{color:var(--c-ar,var(--ink));line-height:1.9;margin:4px 0}'
+'.kc-tbl .kc-na{color:var(--mute);font-size:.8rem}'
+'.kc-draft{display:inline-block;background:var(--rub);color:#fff;border-radius:6px;font-size:.68rem;padding:0 6px;margin-inline-start:4px}'
+'.kc-w{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}'
+'.kc-w span{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:3px 8px;text-align:center}'
+'.kc-w span i{display:block;font-style:normal;direction:ltr;font-family:CopticNoto,serif;color:var(--c-cop,var(--ink))}'
+'.kc-w span em{display:block;font-style:normal;font-size:.8rem;color:var(--mute)}'
+'.kc-play{background:var(--acc);color:var(--onacc,#000);border:0;border-radius:8px;padding:4px 12px;margin:4px 0;cursor:pointer}'
+'.kc-hl{background:var(--acc);color:var(--onacc,#000);border-radius:4px}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function norm(c){return String(c||"").normalize("NFC").replace(/[^Ⲁ-⳿Ϣ-ϯͰ-Ͽ]/g,"")}
function hash(c){var s=norm(c),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
function jget(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
var L=jget("khulagi.cop",{c:1,t:0,l:1,w:0,o:0}),OPEN=null;
function saveL(){try{localStorage.setItem("khulagi.cop",JSON.stringify(L))}catch(e){}}
var SPN={pr:"الكاهن",di:"الشماس",pe:"الشعب"};
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}

function bar(){var o=[["c","القبطي"],["t","النطق"],["l","الترجمة الحرفية"],["w","كلمة بكلمة"]];
  return '<div class="kc-bar">'+o.map(function(x){return '<label><input type="checkbox" data-kc="'+x[0]+'"'+(L[x[0]]?' checked':'')+'>'+x[1]+'</label>'}).join("")+'</div>'}

function pieces(sid){var c=K.D.content[sid];return c?c.items.filter(function(i){return i.k==="p"&&i.cop}):[]}
function pieceHtml(it,n){
  var d=CDd[hash(it.cop)],who=SPN[it.sp]||"";
  var h='<div class="kc-row" data-kcrow="'+n+'" data-tr="'+esc(it.tr||"")+'"><div class="kc-cols">';
  h+='<div class="kc-cell kc-lc" data-l="c"'+(L.c?'':' hidden')+'><div class="kc-cop">'+esc(it.cop)+'</div><div class="kc-tr" data-l="t"'+(L.t?'':' hidden')+'>'+(it.tr?esc(it.tr):'<span class="kc-na">لا نطق مكتوب.</span>')+'</div></div>';
  h+='<div class="kc-cell kc-rc" data-l="l"'+(L.l?'':' hidden')+'>'+(who?'<span class="kc-who">'+who+'</span>':'')+(d&&d.l?'<div class="kc-lit">'+esc(d.l)+' <span class="kc-draft">مسوّدة</span></div>':'<div class="kc-na">الترجمة الحرفية لم تُكتب بعد.</div>')+'</div></div>';
  if(d&&d.w&&d.w.length)h+='<div class="kc-w" data-l="w"'+(L.w?'':' hidden')+'>'+d.w.map(function(w){return '<span><i>'+esc(w[0])+'</i><em>'+esc(w[1])+(w[2]?' ؟':'')+'</em></span>'}).join("")+'</div>';
  return h+'</div>'}

function secBody(sid){var ps=pieces(sid);if(!ps.length)return '<p class="hint">لا قطع قبطية في هذا القسم.</p>';
  return '<button class="kc-play" data-kcplay="all">▶ اقرأ القسم بالترتيب</button><div class="kc-tbl">'+ps.map(function(it,i){return pieceHtml(it,i+1)}).join("")+'</div>'}

function view(){
  K.ctl(false);
  var g=K.D.groups.filter(function(x){return x.id==="bas"})[0],h='<div class="crumb"><button data-nav="#/">⌂ الرئيسية</button></div><div class="gh"><h2>الخولاجي القبطي الدراسي</h2></div>';
  h+='<p class="hint">قسم دراسي مستقل: النص القبطي + النطق + ترجمة حرفية. الترجمة مسوّدة وتحتاج مراجعة، والقراءة الصوتية تقريبية.</p>'+bar()+'<label class="kc-only"><input type="checkbox" data-kc="o"'+(L.o?' checked':'')+'>المترجَم فقط</label>';
  K.app.innerHTML=h+'<p class="hint">جارٍ التحميل…</p>'+K.bnav('cop');
  var go=function(){
    var st=(DT.stageOf&&DT.stageOf.bas)||{},names=DT.stages||[];
    var o=h;
    names.forEach(function(nm,si){
      var secs=g.sections.filter(function(s){return st[s.id]===si});if(!secs.length)return;
      o+='<div class="kc-st">'+esc(nm[0])+'</div>';
      secs.forEach(function(s){var n=pieces(s.id).length,tr=0;pieces(s.id).forEach(function(i){if(CDd[hash(i.cop)])tr++});
        if(L.o&&!tr)return;o+='<div class="kc-sec'+(tr?'':' kc-dim')+'" data-kcsec="'+s.id+'"><b>'+esc(s.title)+'</b><small>'+(tr?ar(tr)+'/'+ar(n)+' · ':'')+'ص '+ar(s.page||"")+'</small><span>'+(OPEN===s.id?'▼':'◀')+'</span></div>'+(OPEN===s.id?'<div data-kcbody="'+s.id+'">'+secBody(s.id)+'<button class="kc-fold" data-kcsec="'+s.id+'">▲ طيّ القسم</button></div>':'')});
    });
    K.app.innerHTML=o+K.bnav('cop');
  };
  Promise.resolve(K.ensure?K.ensure("bas"):0).then(go,go);
}

var Q=[],QI=-1,PLAYING=false;
function rows(){return [].slice.call(document.querySelectorAll(".kc-row"))}
function clearOn(){document.querySelectorAll(".kc-row.kc-on").forEach(function(x){x.classList.remove("kc-on")})}
function setBtn(){var b=document.querySelector('[data-kcplay="all"]');if(b)b.textContent=PLAYING?'⏹ إيقاف القراءة':'▶ اقرأ القسم بالترتيب'}
function stopAll(){PLAYING=false;QI=-1;try{speechSynthesis.cancel()}catch(e){}clearOn();setBtn()}
function speakAt(i){
  var rs=rows();
  while(i<rs.length&&!rs[i].getAttribute("data-tr"))i++;
  if(!PLAYING||i>=rs.length){stopAll();return}
  QI=i;clearOn();var r=rs[i];r.classList.add("kc-on");try{r.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}
  var u=new SpeechSynthesisUtterance(r.getAttribute("data-tr"));u.lang="ar-SA";u.rate=.8;
  u.onend=function(){if(PLAYING&&QI===i)speakAt(i+1)};u.onerror=function(){if(PLAYING&&QI===i)speakAt(i+1)};
  speechSynthesis.speak(u)}
function playFrom(i){
  if(!window.speechSynthesis){K.toast&&K.toast("القراءة الصوتية غير متاحة في هذا المتصفح");return}
  try{speechSynthesis.cancel()}catch(e){}PLAYING=true;setBtn();setTimeout(function(){speakAt(i)},80)}
window.addEventListener("hashchange",function(){if(PLAYING)stopAll()});

document.addEventListener("click",function(e){
  if(location.hash!=="#/cop")return;
  var t=e.target,p=t.closest&&t.closest("[data-kcplay]");if(p){e.preventDefault();if(PLAYING)stopAll();else playFrom(0);return}
  var rw=t.closest&&t.closest("[data-kcrow]");if(rw&&!t.closest("[data-kcsec]")){var ix=rows().indexOf(rw);if(ix>=0){if(PLAYING&&QI===ix)stopAll();else playFrom(ix)}return}
  var s=t.closest&&t.closest("[data-kcsec]");if(s){var id=s.getAttribute("data-kcsec");stopAll();OPEN=OPEN===id?null:id;var y=window.scrollY;view();setTimeout(function(){window.scrollTo(0,y)},60);return}
});
document.addEventListener("change",function(e){
  if(location.hash!=="#/cop")return;
  var c=e.target.getAttribute&&e.target.getAttribute("data-kc");if(!c)return;
  L[c]=e.target.checked?1:0;saveL();if(c==='o'){view();return}
  document.querySelectorAll('[data-l="'+c+'"]').forEach(function(x){x.hidden=!L[c]})});

window.KCOP={view:view,hash:hash};
})();
