/* يبني cop-data.js من tools/cop-lit.txt ومن content-bas.txt.
   المفتاح = بصمة النص القبطي نفسه، فلا تتأثر الترجمة بتغيّر ترتيب القطع، وإن تغيّر النص القبطي يختفي ترجمته حتى تُراجع. */
var fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
function norm(c){return String(c).normalize("NFC").replace(/[^Ⲁ-⳿Ϣ-ϯͰ-Ͽ]/g,"")}
function hash(c){var h=2166136261,s=norm(c);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
var src=fs.readFileSync(path.join(root,"tools/cop-lit.txt"),"utf8").split("\n"),secs={},cur=null,last=null;
src.forEach(function(l){
  if(l.charAt(0)==="#"&&l.charAt(1)!=="#")return;
  if(l.indexOf("## ")===0){cur=l.slice(3).trim();secs[cur]=[];last=null;return}
  if(!cur||!l.trim())return;
  if(l.indexOf("w: ")===0){last.w=l.slice(3).split(";").map(function(p){var a=p.trim().split("=");var g=a.slice(1).join("=").trim(),u=/؟$/.test(g);return [a[0].trim(),u?g.replace(/\s*؟$/,""):g,u?1:0]});return}
  var i=l.indexOf("|");last={g:l.slice(0,i).trim(),l:l.slice(i+1).trim()};secs[cur].push(last)});
var out={},bad=0,n=0;
["bas","greg"].forEach(function(f){
  var t=fs.readFileSync(path.join(root,"content-"+f+".txt"),"utf8").split("\n"),sec=null,cs={};
  t.forEach(function(l){
    if(l.indexOf("## ")===0){sec=l.slice(3).split("|")[0].trim();cs[sec]=[];return}
    if(sec&&l.indexOf("c: ")===0)cs[sec].push(l.slice(3))});
  Object.keys(secs).forEach(function(id){
    if(!cs[id])return;var cl=cs[id];
    if(cl.length!==secs[id].length){console.log("✗ "+id+": قطع قبطية "+cl.length+" ≠ ترجمات "+secs[id].length);bad++;return}
    secs[id].forEach(function(e,i){
      if(norm(cl[i]).indexOf(norm(e.g))!==0){console.log("✗ "+id+" #"+(i+1)+": بداية النص القبطي لا تطابق «"+e.g+"»");bad++;return}
      var o={l:e.l};if(e.w)o.w=e.w;out[hash(cl[i])]=o;n++})})});
if(bad){console.log("فشل البناء");process.exit(1)}
var secsDone={};Object.keys(secs).forEach(function(k){secsDone[k]=secs[k].length});
fs.writeFileSync(path.join(root,"cop-data.js"),"/* مولَّد من tools/cop-lit.txt بواسطة tools/cop-build.js — لا يُعدَّل يدويًا. ترجمة حرفية مسوّدة. */\nwindow.KCOP_DATA="+JSON.stringify({d:out,s:secsDone})+";\n");
console.log("تمّ: "+n+" قطعة مترجمة في "+Object.keys(secs).length+" قسم");
