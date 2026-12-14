/* يضيف أقسام ترجمة إلى tools/cop-lit.txt من ملف نصي: «## id» ثم أسطر «رقم| الترجمة» (رقم القطعة القبطية بالترتيب)،
   ويكتب كلمة الحراسة (أول كلمة قبطية) تلقائيًا. الاستخدام: node tools/cop-add.js ملف.txt */
var fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
var src=fs.readFileSync(process.argv[2],"utf8").split("\n");
var sec=null,cs={};
["bas","greg"].forEach(function(f){fs.readFileSync(path.join(root,"content-"+f+".txt"),"utf8").split("\n").forEach(function(l){if(l.indexOf("## ")===0){sec=l.slice(3).split("|")[0].trim();cs[sec]=[];return}if(sec&&l.indexOf("c: ")===0)cs[sec].push(l.slice(3))})});
var out="",cur=null,exp=0,bad=0;
function flush(){if(cur&&exp!==cs[cur].length){console.log("✗ "+cur+": "+exp+" ترجمة مقابل "+cs[cur].length+" قطعة");bad++}}
src.forEach(function(l){
  if(l.indexOf("## ")===0){flush();cur=l.slice(3).trim();exp=0;if(!cs[cur]){console.log("✗ قسم مجهول "+cur);bad++}out+=l+"\n";return}
  if(!l.trim()||!cur)return;
  var m=l.match(/^(\d+)\|\s*(.*)$/);
  if(m){var n=+m[1];if(n!==exp+1){console.log("✗ "+cur+": رقم "+n+" بدل "+(exp+1));bad++}exp=n;
    var c=cs[cur][n-1]||"";var g=c.split(/\s+/)[0];out+=g+" | "+m[2]+"\n";return}
  if(l.indexOf("w: ")===0){out+=l+"\n";return}
  console.log("؟ سطر غير مفهوم: "+l.slice(0,40));bad++});
flush();
if(bad){console.log("لم يُضَف شيء");process.exit(1)}
fs.appendFileSync(path.join(root,"tools/cop-lit.txt"),out);console.log("أُضيف");
