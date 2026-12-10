/* يولّد مجموعة «دلال كيهك» (موقع الأنبا تكلا) في data.js بين العلامتين DK-START / DK-END
   من tools/dk-index.json (ملف content-dk.txt يُولَّد من صفحات الموقع). تشغيل: node tools/gen-kp.js */
const fs=require('fs');
const R=JSON.parse(fs.readFileSync('tools/dk-index.json','utf8'));
const q=s=>JSON.stringify(s);
let out='/*DK-START*/\n    { id: "dk", file: "dk", chooser: true, title: '+q('دلال شهر كيهك — تكملة الترتيب (موقع الأنبا تكلا، مسوّدة)')+', sections: [\n'+
  R.map(x=>'      { id: '+q(x.id)+', title: '+q(x.title)+', page: '+x.page+', cat: "occ", kind: '+q(x.kind)+', sub: '+q(x.sub)+', occ: "kiahk" }').join(',\n')+' ] },\n/*DK-END*/\n';
let d=fs.readFileSync('data.js','utf8');
if(d.includes('/*DK-START*/'))d=d.replace(/\/\*DK-START\*\/[\s\S]*?\/\*DK-END\*\/\n/,out);
else d=d.replace('/*KP-START*/',out+'/*KP-START*/');
fs.writeFileSync('data.js',d);console.log('ok',R.length);
