/* يولّد مجموعة «الإبصلمودية الكيهكية» (موقع الأنبا تكلا) في data.js بين العلامتين KP-START / KP-END
   من tools/kp-index.json (ملف content-kp.txt يُولَّد من صفحات الموقع). تشغيل: node tools/gen-kp.js */
const fs=require('fs');
const R=JSON.parse(fs.readFileSync('tools/kp-index.json','utf8'));
const q=s=>JSON.stringify(s);
let out='/*KP-START*/\n    { id: "kp", file: "kp", chooser: true, title: '+q('الإبصلمودية الكيهكية — موقع الأنبا تكلا (مسوّدة، نص عربي)')+', sections: [\n'+
  R.map(x=>'      { id: '+q(x.id)+', title: '+q(x.title)+', page: '+x.page+', cat: "occ", kind: '+q(x.kind)+', sub: '+q(x.sub)+', occ: "kiahk" }').join(',\n')+' ] },\n/*KP-END*/\n';
let d=fs.readFileSync('data.js','utf8');
if(d.includes('/*KP-START*/'))d=d.replace(/\/\*KP-START\*\/[\s\S]*?\/\*KP-END\*\/\n/,out);
else d=d.replace('/*TK-START*/',out+'/*TK-START*/');
fs.writeFileSync('data.js',d);console.log('ok',R.length);
