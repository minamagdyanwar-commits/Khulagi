/* قائمة الألحان التي ينقصها الجزء القبطي المعرّب: كل فقرة h: (عربي فقط) بلا t:/T:/c: بعدها.
   node tools/missing-coptic.js [--ids]   الإخراج: لكل قسم عدد الفقرات الناقصة وبدايتها. */
const fs=require('fs');
const files=fs.readdirSync('.').filter(f=>/^content-.*\.txt$/.test(f));
let tot=0;const out=[];
for(const f of files){let id=null,pend=null,miss=[];
  const flush=()=>{if(pend){miss.push(pend);pend=null}};
  const done=()=>{flush();if(id&&miss.length){out.push({id,n:miss.length,first:miss[0].slice(0,50)});tot+=miss.length}miss=[]};
  for(const l of fs.readFileSync(f,'utf8').split('\n')){
    if(l.startsWith('## ')){done();id=l.slice(3).split('|')[0].trim();continue}
    if(l.startsWith('h: ')){flush();pend=l.slice(3);continue}
    if(/^(t|T|c): /.test(l)){pend=null;continue}
  }
  done()}
out.forEach(o=>console.log(o.id+'\t'+o.n+'\t'+o.first));
console.log('— الإجمالي: '+tot+' فقرة ناقصة في '+out.length+' قسما');
