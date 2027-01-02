/* وحدة «اليوم»: قراءات القطمارس والسنكسار لكل يوم (المحتوى من مشروع «الرفيق الروحي»)، وبطاقات الصفحة الرئيسية */
(function(){
"use strict";
var K=window.KH;if(!K)return;
var esc=K.esc,ar=K.ar9;
var DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
var CMN=["توت","بابة","هاتور","كيهك","طوبة","أمشير","برمهات","برمودة","بشنس","بؤونة","أبيب","مسرى","النسيء"];
var ORDER=["oshia","bakr","boulos","catholicon","abraksis","liturgy"];
var LAB={oshia:"إنجيل عشية",bakr:"إنجيل باكر",boulos:"البولس",catholicon:"الكاثوليكون",abraksis:"الإبركسيس",liturgy:"إنجيل القداس"};
var LP={};
function load(src){if(LP[src])return LP[src];LP[src]=new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=function(){res()};s.onerror=function(){delete LP[src];rej(new Error(src))};document.head.appendChild(s)});return LP[src]}
function need(list){return Promise.all(list.map(load))}
var OFF=0;
function dateOf(off){var d=null;try{d=K.seasonDate&&K.seasonDate()}catch(e){}d=d?new Date(d.getTime()):new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+(off||0));return d}
function cop(dt){return window.KCAL?KCAL.coptic(dt):null}
function readingsFor(dt){
  var c=cop(dt),R=window.KG_READ;if(!c||!R)return null;
  var Y=window.KG_READ_Y,iso=dt.getFullYear()+"-"+("0"+(dt.getMonth()+1)).slice(-2)+"-"+("0"+dt.getDate()).slice(-2);
  if(Y&&Y.d[iso])return {t:Y.d[iso].t,r:sortR(Y.d[iso].r),upd:Y.y,n:Y.d[iso].n};
  var d=R.d[c.m+"-"+c.d];
  if(dt.getDay()===0&&!(d&&d.f)){var w=Math.min(Math.ceil(c.d/7),5),u=R.u[c.m+"-"+w];if(u)return {t:u.t,r:sortR(u.r),sunday:true}}
  if(!d)return null;return {t:d.t,r:sortR(R.r[d.x]||[])}}
function sortR(a){return a.slice().sort(function(x,y){return ORDER.indexOf(x.k)-ORDER.indexOf(y.k)})}

/* تقسيم نص السنكسار إلى مجموعات: عنوان كل قديس وفقراته */
function synGroups(s,ps){
  var SW=/^(استشهاد|نياحة|تذكار|القديس[ةون]*|الشهيد[ةون]*|البابا|الأنبا|أنبا|الأب|الراهب|الأسقف|البطريرك|الثالث|الخامس|والتسعين|والعشرين|وأولادها|وزملائه|وزملاؤه|الجندي|الكاهن|النبي|الرسول)$/;
  var SN=function(t){return String(t).replace(/[ً-ْٰ]/g,"").replace(/[أإآ]/g,"ا").split(/[\s،.:؛()]+/).filter(function(w){return w.length>2&&!SW.test(w)})};
  var SRE=/^(و?في مثل هذا اليوم|و?في هذا اليوم|وفيه)/,H=s.h||[],g=[],nx=0,cur=null;
  ps.forEach(function(p,pi){
    var st=false,hd="";
    if(pi===0||SRE.test(p)){st=true}
    if(nx<H.length&&!st){var pw=SN(p.slice(0,90));if(SN(H[nx]).filter(function(w){return pw.indexOf(w)>=0}).length>=1)st=true}
    if(st&&H.length>1||pi===0){if(nx<H.length){hd=H[nx];nx++}cur=null}
    if(!cur||(st&&H.length>1)){cur={h:hd,ps:[]};g.push(cur)}
    cur.ps.push(p)});
  return g}
function synFor(dt){var c=cop(dt),H=window.KG_SYNH;if(!c||!H)return null;var m=Math.min(c.m,13)-1,i=c.d-1;return {h:(H.h[m]||[])[i]||[],i:i,m:m}}
function dateStr(dt){var c=cop(dt);return {cop:c?ar(c.d)+" "+CMN[c.m-1]+" "+ar(c.y):"",gre:DAYS[dt.getDay()]+" "+ar(dt.getDate())+"/"+ar(dt.getMonth()+1)+"/"+ar(dt.getFullYear())}}
function fastInfo(dt){try{var i=KCAL.dayInfo(dt),l=KCAL.label(dt);return {fast:!!i.fast,text:l&&l.text||"",feasts:(i.feasts||[]).map(function(f){return f.name||f})}}catch(e){return {fast:false,text:"",feasts:[]}}}
function riteLine(dt){try{var r=KCAL.rite(dt);return r}catch(e){return null}}

/* ---------- بطاقات الرئيسية ---------- */
function homeCards(dt){
  var f=fastInfo(dt),r=riteLine(dt),h='';
  h+='<div class="kdc"><div class="kdh"><b>طقس اليوم</b><span class="kdb '+(f.fast?'fs':'fr')+'">'+(f.fast?'يوم صيام':'فِطر')+'</span></div>';
  if(f.text)h+='<p class="kdp">'+esc(f.text)+'</p>';
  if(f.feasts.length)h+='<p class="kdp">'+esc(f.feasts.join(" · "))+'</p>';
  if(r)h+='<p class="kdp"><b>'+esc(r.rite)+'</b>'+(r.tune?' · لحن '+esc(r.tune):'')+'</p>'+((r.notes||[]).length?'<ul class="kdu">'+r.notes.slice(0,2).map(function(n){return '<li>'+esc(n)+'</li>'}).join("")+'</ul>':'');
  h+='<button class="kdgo" data-nav="#/dxlist">تفاصيل الطقس والقوائم ‹</button></div>';
  h+='<div class="kdc" id="kd-read"><div class="kdh"><b>قراءات اليوم</b></div><p class="kdp kdm">جارٍ التحميل…</p></div>';
  h+='<div class="kdc" id="kd-syn"><div class="kdh"><b>السنكسار</b></div><p class="kdp kdm">جارٍ التحميل…</p></div>';
  return h}
function fillHome(){
  var box=document.getElementById("kdhome");if(!box)return;
  var dt=dateOf(0);box.innerHTML=homeCards(dt);
  need(["readings.js","readings-y.js","syn-h.js"]).then(function(){
    if(!document.getElementById("kdhome"))return;
    var rd=readingsFor(dt),a=document.getElementById("kd-read"),s=synFor(dt),b=document.getElementById("kd-syn");
    if(a)a.innerHTML='<div class="kdh"><b>قراءات اليوم</b></div>'+(rd?'<p class="kdp"><b>'+esc(rd.t||"")+'</b></p><ul class="kdu kdr">'+rd.r.map(function(x){return '<li><span>'+LAB[x.k]+'</span> '+esc(x.gr||x.sr||"")+'</li>'}).join("")+'</ul>':'<p class="kdp kdm">لا توجد قراءات لهذا اليوم.</p>')+'<button class="kdgo" data-nav="#/read">افتح القراءات ‹</button>';
    if(b)b.innerHTML='<div class="kdh"><b>السنكسار</b></div>'+(s&&s.h.length?'<ul class="kdu">'+s.h.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>':'<p class="kdp kdm">لا تذكار مسجّل لهذا اليوم.</p>')+'<button class="kdgo" data-nav="#/syn">اقرأ السنكسار ‹</button>'
  }).catch(function(){var a=document.getElementById("kd-read"),b=document.getElementById("kd-syn");if(a)a.innerHTML='<div class="kdh"><b>قراءات اليوم</b></div><p class="kdp kdm">تعذّر التحميل بلا إنترنت (يُحفظ بعد أول فتح).</p>';if(b)b.innerHTML=''})}

/* ---------- صفحتا القراءات والسنكسار ---------- */
function view(mode){
  K.ctl(false);document.title=(mode==="syn"?"السنكسار":"القراءات")+" — الخولاجي";
  var dt=dateOf(OFF),d=dateStr(dt);
  var h='<div class="kdpg"><div class="kdnav"><button data-kdo="-1" aria-label="اليوم السابق"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div><b>'+d.cop+'</b><small>'+d.gre+'</small></div><button data-kdo="1" aria-label="اليوم التالي"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button></div>';
  if(OFF)h+='<button class="kdtoday" data-kdo="0">العودة إلى اليوم</button>';
  h+='<div class="seg"><button data-kdt="read" class="'+(mode==="read"?'on':'')+'">القراءات</button><button data-kdt="syn" class="'+(mode==="syn"?'on':'')+'">السنكسار</button></div><div id="kdbody"><p class="kdp kdm" style="padding:14px">جارٍ التحميل…</p></div></div>'+K.bnav("read");
  K.app.innerHTML=h;window.scrollTo(0,0);
  var files=mode==="syn"?["syn-h.js","syn-full.js"]:["readings.js","readings-y.js"];
  need(files).then(function(){var b=document.getElementById("kdbody");if(!b)return;b.innerHTML=mode==="syn"?synBody(dt):readBody(dt)}).catch(function(){var b=document.getElementById("kdbody");if(b)b.innerHTML='<p class="kdp kdm" style="padding:14px">تعذّر التحميل. افتح الصفحة مرة بالإنترنت ليُحفظ المحتوى.</p>'})}
function readBody(dt){
  var rd=readingsFor(dt);if(!rd)return '<p class="kdp kdm" style="padding:14px">لا توجد قراءات لهذا اليوم.</p>';
  var h='<h2 class="kdt">'+esc(rd.t||"")+'</h2>'+(rd.sunday?'<p class="kdp kdm" style="padding:0 14px">قراءات الأحد من القطمارس السنوي.</p>':'')+(rd.n?'<p class="kdp" style="padding:0 14px">'+esc(rd.n)+'</p>':'')+(rd.upd&&!rd.n?'<p class="kdp kdm" style="padding:0 14px">قراءات هذا اليوم محدَّثة لسنة '+ar(rd.upd)+' (المصدر: avabishoy.com ثم st-takla.org).</p>':'');
  rd.r.forEach(function(x,i){
    var ref=x.gr||x.sr||"";
    h+='<details class="kdd"><summary><div><b>'+LAB[x.k]+'</b><span>'+esc(ref)+'</span></div></summary><div class="kdx">';
    var cl=function(t){t=String(t||"");var m=t.match(/^([\s\S]*?)\s*\(([^()]{12,})\)\s*$/);return m?'<p>'+esc(m[1])+'</p><div class="kdcl"><span>'+esc(m[2].trim())+'</span></div>':'<p>'+esc(t)+'</p>'};
    var CL={boulos:"نعمة الله الآب تحل على أرواحكم يا آبائي وإخوتي، آمين",catholicon:"لا تحبوا العالم ولا الأشياء التي في العالم، العالم يمضي وشهواته، وأما الذي يصنع إرادة الله يدوم إلى الأبد، آمين",abraksis:"لم تزل كلمة الرب تنمو وتعتز وتثبت في كنيسة الله المقدسة، آمين"};
    var cf=function(t,k){t=String(t||"");if(/\([^()]{12,}\)\s*$/.test(t))return cl(t);return cl(t)+(CL[k]?'<div class="kdcl"><span>'+esc(CL[k])+'</span></div>':'')};
    if(x.gr)h+=(x.p?'<div class="kdl">'+esc(x.pr||"")+'</div>'+cl(x.p):'')+'<div class="kdl">'+esc(x.gr)+'</div>'+cl(x.g)+'<div class="kdcl"><span>والمجد لله دائما</span></div>';
    else h+=(x.rr?'<div class="kdl">'+esc(x.rr)+'</div>':'')+cf(x.p,x.k);
    h+='</div></details>'});
  return h+'<p class="hint" style="margin:10px 14px">المصدر: قطمارس الأيام — دير الشهيد العظيم مارمينا العجائبي بمريوط ٢٠٢٠ (عن مشروع «الرفيق الروحي»)، والنص من ترجمة فان دايك. <span class="tag">مسوّدة</span> تحتاج مراجعة.</p>'}
function synBody(dt){
  var s=synFor(dt),F=window.KG_SYNF;if(!s)return '';
  var h='<h2 class="kdt">سنكسار اليوم</h2>';
  var ps=(F&&F[s.m]&&F[s.m][s.i])||[];
  if(!ps.length)h+='<p class="kdp kdm" style="padding:14px">لا نص مسجّل لهذا اليوم.</p>';
  else if(s.h.length>1)synGroups(s,ps).forEach(function(g){h+='<section class="kdsg">'+(g.h?'<h3>'+esc(g.h)+'</h3>':'')+g.ps.map(function(p){return '<p class="kdsp">'+esc(p)+'</p>'}).join("")+'</section>'});
  else{if(s.h.length)h+='<ul class="kdu kdsh">'+s.h.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>';h+=ps.map(function(p){return '<p class="kdsp">'+esc(p)+'</p>'}).join("")}
  return h+'<p class="hint" style="margin:10px 14px">المصدر: كتاب السنكسار — مكتبة دير السيدة العذراء السريان (عن مشروع «الرفيق الروحي»)، نص مستخرج بالمسح الضوئي وقد تظهر فيه أخطاء إملائية. <span class="tag">مسوّدة</span> تحتاج مراجعة.</p>'}
document.addEventListener("click",function(e){
  var o=e.target.closest("[data-kdo]");if(o){var v=+o.getAttribute("data-kdo");OFF=v===0?0:OFF+v;view(/^#\/syn/.test(location.hash)?"syn":"read");return}
  var t=e.target.closest("[data-kdt]");if(t){location.hash="#/"+t.getAttribute("data-kdt");return}
});
window.KD={synGroups:synGroups,view:view,fillHome:fillHome,load:need,readingsFor:readingsFor,synFor:synFor,dateOf:dateOf};
})();
