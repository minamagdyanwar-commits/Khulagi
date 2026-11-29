/* يولّد مجموعات «ألحان أسامة لطفي» في data.js من tools/osama-index.json
   (بين العلامتين OSAMA-START / OSAMA-END). تشغيل: node tools/gen-osama.js
   كل كتاب = مجموعة بملف المحتوى content-osama.txt المشترك (file:"osama"). */
const fs=require('fs');
const B=JSON.parse(fs.readFileSync('tools/osama-index.json','utf8'));
const q=s=>JSON.stringify(s);
let out='/*OSAMA-START*/\n';
B.forEach(b=>{out+='    { id: '+q(b.id)+', file: "osama", title: '+q(b.title+' (مسوّدة)')+', sections: [\n'+
  b.sections.map(s=>'      { id: '+q(s.id)+', title: '+q(s.title)+', page: '+s.page+(s.sub?', sub: '+q(s.sub):'')+' }').join(',\n')+' ] },\n'});
out+='/*OSAMA-END*/\n';
let d=fs.readFileSync('data.js','utf8');
if(d.includes('/*OSAMA-START*/'))d=d.replace(/\/\*OSAMA-START\*\/[\s\S]*?\/\*OSAMA-END\*\/\n/,out);
else{const old=d.match(/    \{ id: "osama"[\s\S]*?\] \},\n/);if(old)d=d.replace(old[0],out);else d=d.replace('    { id: "app", title: "الملحق"',out+'    { id: "app", title: "الملحق"')}
fs.writeFileSync('data.js',d);console.log('ok',B.length,'books');
