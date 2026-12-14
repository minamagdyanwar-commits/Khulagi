/* الخولاجي القبطي الدراسي — نفس قارئ الخولاجي، بعمودين: القبطي + الترجمة الحرفية (مسوّدة) + أزرار استماع. cop-data.js مولَّد من tools/cop-lit.txt */
(function(){
var K=window.KH,DT=window.KS_DATA||{},CDd=(window.KCOP_DATA||{}).d||{};
if(!K)return;
var esc=K.esc;
var css='.opts label[data-kc] span{font-size:.88rem!important}'
+'.kcp{float:inline-start;margin:0 0 2px 6px;width:28px;height:28px;border-radius:50%;border:1.5px solid var(--acc);background:var(--card2,var(--card));color:var(--acc);font-size:.7rem;line-height:1;cursor:pointer;padding:0}'
+'.kcp.on{background:var(--acc);color:var(--onacc,#000)}'
+'.row.kc-on{background:color-mix(in srgb,var(--acc) 20%,transparent)}'
+'.kcbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0;padding:8px 10px;background:var(--card);border:1px solid var(--line);border-radius:12px}'
+'.kcbar button{background:var(--acc);color:var(--onacc,#000);border:0;border-radius:10px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer}'
+'.kcbar small{color:var(--mute);flex:1;min-width:140px}'
+'.kcw{display:flex;flex-wrap:wrap;gap:6px;margin:4px 8px 8px;direction:rtl}.kcw span{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:2px 8px;text-align:center}.kcw i{display:block;font-style:normal;direction:ltr;color:var(--c-cop,var(--ink))}.kcw em{display:block;font-style:normal;font-size:.8rem;color:var(--mute)}'
+'.kc-st{margin:14px 0 4px;color:var(--acc);font-weight:700}'
+'.kc-sec{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:5px 0;cursor:pointer}.kc-sec b{flex:1;font-weight:600}.kc-sec small{color:var(--mute)}.kc-sec.kc-dim{opacity:.55}'
+'.kc-only{display:flex;gap:6px;align-items:center;font-size:.85rem;color:var(--ink);margin:6px 4px}'
+'.kc-go{display:block;width:100%;margin:8px 0;padding:10px;border:0;border-radius:10px;background:var(--acc);color:var(--onacc,#000);font:inherit;font-weight:700;cursor:pointer}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function norm(c){return String(c||"").normalize("NFC").replace(/[^Ⲁ-⳿Ϣ-ϯͰ-Ͽ]/g,"")}
function hash(c){var s=norm(c),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
function jget(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
var L=jget("khulagi.cop",{c:1,t:0,l:1,w:0,o:0});
function saveL(){try{localStorage.setItem("khulagi.cop",JSON.stringify(L))}catch(e){}}

/* وضع الدراسة: علم في sessionStorage يُمسح عند مغادرة القارئ */
function on(){try{return sessionStorage.getItem("khulagi.copm")==="1"}catch(e){return false}}
function setOn(v){try{sessionStorage.setItem("khulagi.copm",v?"1":"")}catch(e){}}
function off(){if(on()&&!PEND){setOn(false);stopAll()}}
function cols(){var a=[];if(L.l)a.push("ar");if(L.t)a.push("tr");if(L.c)a.push("cop");return a}
function opts(){var d=[["l","ترجمة","الترجمة الحرفية"],["t","نطق","النطق"],["c","قبطي ","القبطي"],["w","كلمة","كلمة بكلمة"]];
  return d.map(function(x){return '<label data-kc="1" title="'+x[2]+'"><input type="checkbox" data-o="kc_'+x[0]+'"'+(L[x[0]]?' checked':'')+'><span>'+x[1]+'</span></label>'}).join("")}
function tog(k,v){L[k]=v?1:0;saveL()}
/* يحوّل محتوى القسم إلى قطع قبطية، والعمود العربي = الترجمة الحرفية */
function derive(id,c){if(!c)return c;var n=0,items=[];
  c.items.forEach(function(it){
    if(it.k==="p"&&it.cop){n++;var d=CDd[hash(it.cop)];
      items.push({k:"p",sp:it.sp,who:it.who,cop:it.cop,tr:it.tr,ar:(d&&d.l)?d.l:"الترجمة الحرفية لم تُكتب بعد",kcmis:!(d&&d.l),kcn:n,kcw:d&&d.w})}
    else if(it.k==="pg"||it.k==="r")items.push(it)});
  return {range:c.range,notes:{},items:items}}
function wbw(it){if(!L.w||!it.kcw||!it.kcw.length)return "";
  return '<div class="kcw">'+it.kcw.map(function(w){return '<span><i>'+esc(w[0])+'</i><em>'+esc(w[1])+(w[2]?' ؟':'')+'</em></span>'}).join("")+'</div>'}
function bar(id){return '<div class="kcbar"><button data-kcp="all">'+(PLAYING==="all"?'⏹ إيقاف':'▶ اقرأ الخولاجي كله')+'</button><small>الترجمة الحرفية مسوّدة وتحتاج مراجعة. القراءة تقريبية (تنطق حروف النطق العربي).</small></div>'}

/* ---------- القراءة الصوتية ---------- */
var PLAYING="",QI=-1,PEND=false;
function rows(){return [].slice.call(document.querySelectorAll(".row[data-kcn]"))}
function clearOn(){document.querySelectorAll(".row.kc-on").forEach(function(x){x.classList.remove("kc-on")});document.querySelectorAll(".kcp.on").forEach(function(x){x.classList.remove("on");x.textContent="▶"})}
function setBtn(){var b=document.querySelector('.kcbar [data-kcp="all"]');if(b)b.textContent=PLAYING==="all"?'⏹ إيقاف':'▶ اقرأ الخولاجي كله'}
function stopAll(){PLAYING="";QI=-1;PEND=false;try{speechSynthesis.cancel()}catch(e){}clearOn();setBtn()}
function curId(){var m=location.hash.match(/^#\/s\/([^?]+)/);return m?m[1]:""}
function nextSec(){var id=curId(),g=K.BYID[id]&&K.BYID[id].group,i;if(!g)return null;var a=g.sections;i=a.indexOf(K.BYID[id]);
  for(i++;i<a.length;i++){var c=K.D.content[a[i].id];if(c&&c.items.some(function(x){return x.k==="p"&&x.cop&&x.tr}))return a[i].id}return null}
function speakAt(i){
  var rs=rows();
  if(!PLAYING)return;
  if(i>=rs.length){
    if(PLAYING==="all"){var nx=nextSec();if(nx){PEND=true;location.hash="#/s/"+nx;return}}
    stopAll();return}
  QI=i;clearOn();var r=rs[i];r.classList.add("kc-on");var pb=r.querySelector(".kcp");if(pb){pb.classList.add("on");pb.textContent="⏸"}
  try{r.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}
  var t=trOf(r);
  if(!t){speakAt(i+1);return}
  var u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.8;
  var nxt=function(){if(!PLAYING||QI!==i)return;if(PLAYING==="one"){stopAll();return}speakAt(i+1)};
  u.onend=nxt;u.onerror=nxt;speechSynthesis.speak(u)}
function trOf(r){var n=+r.getAttribute("data-kcn"),id=curId(),c=K.D.content[id];if(!c)return"";var k=0;
  for(var j=0;j<c.items.length;j++){var it=c.items[j];if(it.k==="p"&&it.cop){k++;if(k===n)return it.tr||""}}return""}
function play(mode,i){
  if(!window.speechSynthesis){K.toast&&K.toast("القراءة الصوتية غير متاحة في هذا المتصفح");return}
  try{speechSynthesis.cancel()}catch(e){}PLAYING=mode;setBtn();setTimeout(function(){speakAt(i)},80)}
window.addEventListener("hashchange",function(){
  if(PEND){PEND=false;if(on())setTimeout(function(){if(PLAYING==="all"){setBtn();speakAt(0)}},500);return}
  if(PLAYING)stopAll()});

document.addEventListener("click",function(e){
  var t=e.target,p=t.closest&&t.closest("[data-kcp]");
  if(p&&on()){e.preventDefault();var v=p.getAttribute("data-kcp");
    if(v==="all"){if(PLAYING)stopAll();else play("all",0);return}
    var ix=+v-1;if(PLAYING==="one"&&QI===ix){stopAll();return}play("one",ix);return}
  var s=t.closest&&t.closest("[data-kcsec]");if(s&&location.hash==="#/cop"){e.preventDefault();open(s.getAttribute("data-kcsec"));return}
  var lt=t.closest&&t.closest("[data-kclit]");if(lt&&location.hash==="#/cop"){L.lit=lt.getAttribute("data-kclit");saveL();view();return}
  var g=t.closest&&t.closest("[data-kcgo]");if(g&&location.hash==="#/cop"){open(g.getAttribute("data-kcgo"),true)}
});
function open(id,all){stopAll();setOn(true);if(all){PEND=true;PLAYING="all"}location.hash="#/s/"+id}

/* ---------- الفهرس ---------- */
function pieces(sid){var c=K.D.content[sid];return c?c.items.filter(function(i){return i.k==="p"&&i.cop}):[]}
function MXO(){try{return JSON.parse(sessionStorage.getItem("khulagi.mx")||"{}")}catch(e){return {}}}
function view(){
  K.ctl(false);setOn(false);
  var lit=(L.lit==="greg")?"greg":"bas",LN={bas:"باسيليوس",greg:"غريغوريوس"};
  var g=K.D.groups.filter(function(x){return x.id===lit})[0],h='';
  K.app.innerHTML=h+'<p class="hint">جارٍ التحميل…</p>'+K.bnav('cop');
  var go=function(){
    var stg=(DT.stageOf&&DT.stageOf[lit])||{},names=DT.stages||[],first=(g.sections.filter(function(s){return pieces(s.id).length})[0]||g.sections[0]).id,n=0,tot=0,trn=0;
    var hd='<div class="hd" style="padding:6px 14px 0">الخولاجي الدراسي</div><div class="seg" style="margin:6px 14px 0">'+["bas","greg"].map(function(k){return '<button data-kclit="'+k+'"'+(k===lit?' class="on"':'')+'>'+LN[k]+'</button>'}).join('')+'</div>';
    var body='';
    names.forEach(function(nm,si){
      var secs=g.sections.filter(function(s){return stg[s.id]===si});if(!secs.length)return;
      var b='',cnt=0;
      secs.forEach(function(s){n++;var ps=pieces(s.id),np=ps.length,tr=0;ps.forEach(function(i){if(CDd[hash(i.cop)])tr++});tot+=np;trn+=tr;
        if(L.o&&!tr)return;cnt++;
        b+='<button class="mr'+(tr?'':' kc-dim')+'" data-kcsec="'+s.id+'"><i>'+ar(n)+'</i><span>'+esc(s.title)+'<em>ص '+ar(s.page||"")+(tr?' · '+ar(tr)+'/'+ar(np):'')+'</em></span><u>‹</u></button>'});
      var key="kc/"+lit+"/"+si,open=(MXO()[key]!==undefined)?MXO()[key]:(si===0);
      body+='<div class="mx lv2'+(open?' open':'')+'"><button class="mxh" data-mx="'+key+'"><span>'+esc(nm[0])+'</span><small>'+ar(cnt)+'</small><i>▾</i></button><div class="mxb">'+b+'</div></div>'});
    var pct=tot?Math.round(trn/tot*100):0;
    var o=hd+'<div class="lprog"><i style="width:'+pct+'%"></i></div><p class="hint" style="margin:4px 14px 0">قداس '+LN[lit]+' بقبطيّه وترجمته الحرفية (مسوّدة): '+ar(trn)+' من '+ar(tot)+' قطعة مترجمة. نفس شاشة القراءة، وفي كل قطعة ▶ للاستماع.</p>'
     +'<div class="mlist"><div class="mx lv1 open"><button class="mxh" data-mx="kc/all/'+lit+'"><span>القداس بأقسامه</span><small>'+ar(n)+'</small><i>▾</i></button><div class="mxb">'+body+'</div></div></div>'
     +'<button class="tdstart" data-kcgo="'+first+'">▶ اقرأ الخولاجي كله من أوله</button><label class="kc-only"><input type="checkbox" id="kc-o"'+(L.o?' checked':'')+'>المترجَم فقط</label>';
    K.app.innerHTML=o+K.bnav('cop');
    var cb=document.getElementById("kc-o");if(cb)cb.onchange=function(){L.o=cb.checked?1:0;saveL();view()}};
  Promise.resolve(K.ensure?K.ensure(lit):0).then(go,go)}

window.KCOP={view:view,hash:hash,on:on,off:off,opts:opts,tog:tog,cols:cols,derive:derive,wbw:wbw,bar:bar};
})();
