/* كتاب التسبحة — ترتيب التسبحة (الإبصلمودية) بحسب يوم الأسبوع والموسم والشهر.
   المصدر: ترتيب الإبصلمودية السنوية والكيهكية كما في موقع الأنبا تكلا (أرقام ps-NNN = رقم القطعة في الفهرس)
   وكتاب ألحان أسامة لطفي. المحتوى مسوّدة يحتاج مراجعة. لا يعتمد على شيء خارجي سوى KCAL (التقويم) إن وُجد.
   TSB.build({dt, wd, keys, has, custom, dx}) ← {parts:[{k,h,sub,ids,opt}], flat:[ids], tune, rite, day, notes} */
(function(){
var DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function R(a,b){var o=[];for(var i=a;i<=b;i++)o.push(i)}
function rng(a,b,p){var o=[];for(var i=a;i<=b;i++)o.push((p||"ps-")+("000"+i).slice(-3));return o}
var EP={0:["ps-013","ps-014","ps-015"],1:["ps-045"],2:["ps-056"],3:["ps-065"],4:["ps-074"],5:["ps-085"],6:["ps-094"]};
var TH={0:rng(17,29).concat(rng(30,42)),1:rng(46,55),2:rng(57,64),3:rng(66,73),4:rng(75,84),5:rng(86,93),6:rng(95,105)};
/* إضافات شهر كيهك (طروح وإبصاليات ومدائح على الهوسات والثيؤطوكيات) — موقع الأنبا تكلا، كتاب مدائح كيهك */
var K_H={1:["kd-37"],2:["kd-42","kd-43","kd-44"],3:["kd-48","kd-49","kd-50","kd-51"],4:["kd-36","kd-55","kd-56"]};
var K_EP={0:["kd-57"],1:["kd-38"],2:[],3:[],4:["kd-46"],5:[],6:["kd-02","kd-53"]};
var K_TH={0:["kd-63","kd-64","kd-65","kd-66","kd-58","kd-59","kd-60","kd-61","kd-62"],1:["kd-40"],2:["kd-41"],3:["kd-45"],4:["kd-47"],5:["kd-52"],6:["kd-54"]};
var K_SUN={"kiahk-sun1":["kd-28","kd-29"],"kiahk-sun2":["kd-30","kd-31"],"kiahk-sun3":["kd-32","kd-33"],"kiahk-sun4":["kd-34","kd-35"]};
/* إبصاليات المواسم: [آدام، واطس] */
var SEAS={"lent":[["ps-223"],["ps-224"]],"resurrection":[["ps-226"],["ps-225"]],"pascha":[["ps-226"],["ps-225"]],"thomas":[["ps-226"],["ps-225"]],
  "ascension":[["ps-228"],["ps-227"]],"pentecost":[["ps-230"],["ps-229"]],"apostlesfast":[[],["ps-231"]],"nayrouz":[[],["ps-221"]],"cross":[[],["ps-221"]],
  "paramoun":[["ps-190","ps-191","ps-192"],["ps-190","ps-191","ps-192"]]};
var SEAS_NAME={"lent":"الصوم الكبير","resurrection":"القيامة","pascha":"الخمسين","thomas":"الخمسين","ascension":"الصعود","pentecost":"العنصرة","apostlesfast":"صوم الرسل","nayrouz":"النيروز","cross":"الصليب","paramoun":"برمون الميلاد","kiahk":"شهر كيهك"};
var FE7=/^(nativity|epiphany|annunciation|palm|resurrection|ascension|pentecost)$/;
/* كاشف موسم اليوم: يرجع {id,name,kind,desc} حسب الأولوية من الأخص إلى الأعم */
var SEAS_LIST=[
 ["holyweek","أسبوع الآلام","حزين","تسبحة البصخة لها ترتيب خاص (طقس حزايني) وليست التسبحة السنوية."],
 ["joysat","سبت الفرح","حزين","ليلة انتقالية بين الصلبوت والقيامة، لها ترتيب خاص."],
 ["palm","أحد الشعانين","عيد","الطقس الشعانيني والفرايحي، وتُقال التسبحة بلحن الأحد (آدام)."],
 ["resurrection","عيد القيامة المجيد","عيد","الطقس الفرايحي: تين ناف وإبصاليات القيامة وذكصولوجيات باكر بالسبع طرائق."],
 ["thomas","أحد توما","عيد","من الخمسين: إبصاليات القيامة والطقس الفرايحي."],
 ["ascension","عيد الصعود","عيد","إبصاليات الصعود والطقس الفرايحي، وذكصولوجيات باكر بالسبع طرائق."],
 ["pentecost","عيد العنصرة","عيد","إبصاليات العنصرة والطقس الفرايحي، وذكصولوجيات باكر بالسبع طرائق."],
 ["pascha","الخمسين المقدسة","فرح","الطقس الفرايحي: تين ناف وإبصاليات القيامة، بلا صوم ولا سجود."],
 ["nativity","عيد الميلاد المجيد","عيد","الطقس الفرايحي: ذكصولوجيات باكر بالسبع طرائق وأرباع الناقوس لعيد الميلاد."],
 ["paramoun","برمون الميلاد","عيد","٢٨ كيهك: برمون الميلاد (طروح البرمون) في شهر كيهك."],
 ["epiphany","عيد الغطاس المجيد","عيد","الطقس الفرايحي: ذكصولوجيات باكر بالسبع طرائق وأرباع الغطاس."],
 ["annunciation","عيد البشارة","عيد","الطقس الفرايحي: ذكصولوجيات باكر بالسبع طرائق."],
 ["circumcision","عيد الختان","عيد","الطقس الفرايحي وأرباع الختان."],
 ["cana","عرس قانا الجليل","عيد","الطقس الفرايحي وأرباع قانا."],
 ["presentation","دخول المسيح الهيكل","عيد","الطقس الفرايحي وأرباع الدخول."],
 ["flight","دخول المسيح أرض مصر","عيد","الطقس الفرايحي وأرباع العيد."],
 ["transfiguration","عيد التجلي","عيد","الطقس الفرايحي وأرباع التجلي."],
 ["cross","عيد الصليب","عيد","الطقس الشعانيني وأرباع الصليب."],
 ["nayrouz","عيد النيروز","عيد","رأس السنة القبطية: إبصالية النيروز وأرباعه."],
 ["lazarus","سبت لعازر","صوم","يُصلَّى بالطقس السنوي في آخر الصوم."],
 ["lent","الصوم الكبير","صوم","الطقس الصيامي: إبصالية الصوم الأربعيني بحسب آدام أو واطس، وأرباع الصوم."],
 ["nineveh","صوم نينوى","صوم","الطقس الصيامي: التسبحة بالترتيب السنوي."],
 ["kiahk","شهر كيهك","كيهك","الطقس الكيهكي: بعد كل هوس طروح وإبصاليات ومدائح كيهك، ولكل يوم أسبوع ثيؤطوكيته وطروحه."],
 ["apostlesfast","صوم الرسل","صوم","الطقس السنوي: إبصالية صوم الرسل."],
 ["virginfast","صوم العذراء","صوم","الطقس السنوي (١–١٥ مسرى): تسبحة سنوية مع إكثار ألحان العذراء."],
 ["adv","صوم الميلاد","صوم","الطقس السنوي في الصوم قبل كيهك."]];
function season(keys,rite,wd){keys=keys||[];
  for(var i=0;i<SEAS_LIST.length;i++){var s=SEAS_LIST[i];if(keys.indexOf(s[0])>=0)return {id:s[0],name:s[1],kind:s[2],desc:s[3]}}
  if(keys.indexOf("jonah")>=0)return {id:"nineveh",name:"صوم نينوى",kind:"صوم",desc:SEAS_LIST[20][3]};
  return {id:"annual",name:"الأيام العادية (الطقس السنوي)",kind:"عادي",desc:"تسبحة السنة العادية: الهوسات الأربعة ثم إبصالية وثيؤطوكية يوم الأسبوع."}}
function uniq(a,has){var s={};return a.filter(function(x){if(s[x]||(has&&!has(x)))return false;s[x]=1;return true})}
function build(o){o=o||{};var dt=o.dt||new Date(),has=o.has||function(){return true},wd=(o.wd===undefined||o.wd===null)?dt.getDay():o.wd,rite=null,keys=o.keys;
  try{if(window.KCAL&&KCAL.rite)rite=KCAL.rite(dt)}catch(e){}
  if(!keys){keys=[];try{var oc=KCAL.occasions(dt);keys=oc.keys.slice();(KCAL.dayInfo(dt).seasons||[]).forEach(function(z){if(keys.indexOf(z.k)<0)keys.push(z.k)})}catch(e){}}
  try{var cp=KCAL.coptic(dt);if(!o.keys&&cp&&cp.m===4&&cp.d===28&&keys.indexOf("paramoun")<0)keys=keys.concat(["paramoun"])}catch(e){}
  if(o.occ&&keys.indexOf(o.occ)<0)keys=keys.concat([o.occ]);
  if(o.ks&&keys.indexOf("kiahk-sun"+o.ks)<0)keys=keys.concat(["kiahk-sun"+o.ks]);
  var tune=wd<=2?"آدام":"واطس",adam=tune==="آدام";
  var kiahk=(keys.indexOf("kiahk")>=0||(rite&&rite.rite==="الطقس الكيهكي"&&!o.occ))&&keys.indexOf("nativity")<0,easter=keys.some(function(k){return /^(resurrection|pascha|thomas)/.test(k)}),
      fe7=keys.some(function(k){return FE7.test(k)}),P=[],notes=[];
  function add(k,h,sub,ids,opt,tag){ids=uniq(ids,has);if(ids.length)P.push({k:k,h:h,sub:sub||"",ids:ids,opt:!!opt,tag:tag||""})}
  var kx=function(a){return kiahk?a:[]};
  add("open","افتتاح التسبحة","المزمور ١١٦ ثم «تين ثينو»"+(easter?" و«تين ناف» في الخمسين":""),["ps-001","ps-002"].concat(easter?["ps-003"]:[]).concat(kx(["kd-01"])));
  add("h1","الهوس الأول (خروج ١٥)","هوس ولبش آدام"+(kiahk?" + طرح كيهك":""),["ps-004","ps-005"].concat(kx(K_H[1])),false,kiahk?"كيهك":"");
  add("h2","الهوس الثاني (مزمور ١٣٥)","هوس ولبش"+(kiahk?" + إبصالية ومديح وطرح كيهك":""),["ps-006","ps-007"].concat(kx(K_H[2])),false,kiahk?"كيهك":"");
  add("h3","الهوس الثالث (الثلاثة فتية)","الهوس ثم إبصالية الفتية ومجمع القديسين"+(kiahk?" + ألحان كيهك":""),["ps-008","ps-009","ps-010","ps-011"].concat(kx(K_H[3])),false,kiahk?"كيهك":"");
  add("h4","الهوس الرابع (مزمور ١٤٨ – ١٥٠)","","ps-012".split(",").concat(kx(K_H[4])),false,kiahk?"كيهك":"");
  /* ألحان الموسم */
  var se=[];keys.forEach(function(k){if(SEAS[k]&&!(k==="pascha"&&keys.indexOf("resurrection")>=0)){se=se.concat(SEAS[k][adam?0:1]);if(SEAS_NAME[k])notes.push(SEAS_NAME[k])}});
  if(kiahk&&wd===0){keys.forEach(function(k){if(K_SUN[k])se=se.concat(K_SUN[k])});se.push("ps-189")}
  add("season","ألحان الموسم","إبصاليات وألحان خاصة بموسم اليوم",se,false,"موسم");
  /* إبصالية اليوم ومقدمة الثيؤطوكيات */
  var epi=EP[wd].slice().concat(kx(K_EP[wd]));
  add("epsalia","إبصالية "+DAYS[wd]+" ومقدمة الثيؤطوكيات","بلحن "+tune,epi.concat(["ps-016"]).concat(kx([adam?"kd-39":"kd-03"])),false,"يوم");
  /* ثيؤطوكية اليوم */
  var th=TH[wd].slice();if(kiahk)th=th.concat(K_TH[wd]);
  add("theo","ثيؤطوكية يوم "+DAYS[wd],"بلحن "+tune,th,false,"يوم");
  add("close","ختام الثيؤطوكيات والطلبة",adam?"لحن مراحمك يا إلهي":"لحن «أوبنشويس إيسوس بخرستوس»",[adam?"ps-043":"ps-106","ps-044"],false,"يوم");
  /* الذكصولوجيات */
  var d1=[];if(adam)d1.push("dox_tk_107");
  if(fe7)d1=d1.concat(["dox_7ways","dox_virgin_morning_rest"]);else d1.push("dox_tk_108");
  d1=d1.concat(["dox_tk_109p","dox_tk_110","dox_tk_111","dox_tk_112","dox_tk_113","dox_tk_114"]);
  add("dox","ذكصولوجيات باكر",fe7?"بالسبع طرائق (عيد سيدي كبير)":"ذكصولوجيات باكر المعتادة",d1,false,fe7?"عيد":"");
  add("dxday","ذكصولوجيات المناسبة والقديس","حسب تقويم اليوم",o.dx||[]);
  add("dxmy","ذكصولوجياتي","من قائمة الذكصولوجيات التي اخترتها",o.custom||[]);
  /* أرباع الناقوس */
  var oq=[],all=o.arb||[];all.forEach(function(x){if(x.occ&&keys.indexOf(x.occ)>=0&&x.cat==="occ")oq.push(x.id)});
  var ar=[adam?"tk-137":"tk-138"].concat(oq);if(kiahk)ar.push("kd-123");if(oq.length===0)ar.push(adam?"tk-385":"tk-386");
  add("arb","أرباع الناقوس","بلحن "+tune,ar,false,(oq.length||kiahk)?"موسم":"");
  var sea=season(keys,rite,wd),holy=sea.id==="holyweek"||sea.id==="joysat",holyMiss=false;
  if(holy){P=[];add("holy","تسبحة البصخة","ترتيب خاص بالطقس الحزايني — من كتاب البصخة",["ob-1-3","ob-1-6"],false,"موسم");holyMiss=!P.length}
  var diffs=[],kh=P.filter(function(p){return p.tag==="كيهك"}).length;
  if(kh)diffs.push("شهر كيهك: بعد كل هوس طروح وإبصاليات ومدائح كيهك");
  P.forEach(function(p){if(p.k==="epsalia")diffs.push("إبصالية "+DAYS[wd]+" ومقدمة الثيؤطوكيات"+(kiahk?" + إضافات كيهك":""));else if(p.k==="theo")diffs.push("ثيؤطوكية يوم "+DAYS[wd]+" ("+String(p.ids.length).replace(/\d/g,function(c){return "٠١٢٣٤٥٦٧٨٩".charAt(+c)})+" قطعة)"+(kiahk?" + طروح كيهك":""));else if(p.tag==="موسم"&&p.k==="season")diffs.push("ألحان "+sea.name+" مضافة");else if(p.tag==="عيد")diffs.push("ذكصولوجيات باكر بالسبع طرائق (عيد سيدي كبير)");else if(p.tag==="موسم"&&p.k==="arb")diffs.push("أرباع الناقوس الخاصة بالموسم")});
  diffs.push("اللحن: "+tune+" ("+(adam?"الأحد والاثنين والثلاثاء":"الأربعاء والخميس والجمعة والسبت")+")");
  return {season:sea,diffs:diffs,holy:holy,holyMiss:holyMiss,parts:P,flat:uniq([].concat.apply([],P.map(function(p){return p.ids})),has),tune:tune,rite:rite,wd:wd,day:DAYS[wd],kiahk:kiahk,fe7:fe7,keys:keys,notes:notes}}
window.TSB={build:build,season:season,DAYS:DAYS,SEASONS:SEAS_NAME};
})();
