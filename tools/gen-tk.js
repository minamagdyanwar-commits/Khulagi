/* يولّد مجموعات «مردات الإبركسيس / أرباع الناقوس / تمجيدات» (موقع الأنبا تكلا) في data.js
   من tools/tk-index.json بين العلامتين TK-START / TK-END. تشغيل: node tools/gen-tk.js
   كل مجموعة تقرأ content-tk.txt (file:"tk") وتُعرض باختيار المناسبة أو القديس (chooser). */
const fs=require('fs');
const R=JSON.parse(fs.readFileSync('tools/tk-index.json','utf8'));
const GT={mrd:'مردات',arb:'أرباع الناقوس',tmj:'تمجيدات وألحان القديسين والمناسبات',eps:'الإبصاليات',mdk:'مدائح دلال شهر كيهك',mdd:'مدائح الدرة الأرثوذكسية',psl:'تسبحة نصف الليل (ألحان إضافية)',het:'الهيتنيات'};
const FL={mrd:'tk',arb:'tk',tmj:'tk',eps:'eps',mdk:'mdh',mdd:'mdh',psl:'psl',het:'tk'};
const KO={occ:0,saint:1,gen:2};
const q=s=>JSON.stringify(s);
let out='/*TK-START*/\n';
for(const g of ['mrd','arb','tmj','eps','mdk','mdd','psl','het']){
  const L=R.filter(x=>x.g===g).sort((a,b)=>KO[a.cat]-KO[b.cat]||a.sub.localeCompare(b.sub,'ar')||a.page-b.page);
  out+='    { id: '+q(g)+', file: "'+FL[g]+'", chooser: true, title: '+q(GT[g]+' — موقع الأنبا تكلا (مسوّدة)')+', sections: [\n'+
    L.map(x=>'      { id: '+q(x.id)+', title: '+q(x.title)+', page: '+x.page+', cat: '+q(x.cat)+(x.kind?', kind: '+q(x.kind):'')+', sub: '+q(x.sub)+(x.occ?', occ: '+q(x.occ):'')+' }').join(',\n')+' ] },\n';
}
out+='/*TK-END*/\n';
let d=fs.readFileSync('data.js','utf8');
if(d.includes('/*TK-START*/'))d=d.replace(/\/\*TK-START\*\/[\s\S]*?\/\*TK-END\*\/\n/,out);
else d=d.replace('/*OSAMA-START*/',out+'/*OSAMA-START*/');
fs.writeFileSync('data.js',d);console.log('ok');
