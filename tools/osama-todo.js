/* قائمة ألحان أسامة لطفي بحالتها: كاملة / ينقصها المعرّب / غير منقولة — تُكتب في osama-todo.md
   node tools/osama-todo.js */
const fs=require('fs');
const idx=JSON.parse(fs.readFileSync('tools/osama-index.json','utf8'));
const txt=fs.existsSync('content-osama.txt')?fs.readFileSync('content-osama.txt','utf8'):'';
const st={};let cur=null;
for(const l of txt.split('\n')){
  if(l.startsWith('## ')){cur=l.slice(3).split('|')[0].trim();st[cur]={ar:0,tr:0,h:0};continue}
  if(!cur)continue;
  if(/^(a|h): /.test(l))st[cur].ar++;
  if(/^h: /.test(l))st[cur].h++;
  if(/^(t|T): /.test(l))st[cur].tr++;
}
const mapDone={"oa-r3":"os-shukr-mard","oa-r4":"os-arba","oa-r7":"os-khitam-dox","oa-r10":"os-mard-ing"};
let out='# ألحان أسامة لطفي — حالة النقل\n\n«كاملة» = عربي ومعرّب · «ينقصها المعرّب» = العربي منقول والمعرّب ناقص · «غير منقولة» = لا عربي ولا معرّب بعد\n';
let tot={ok:0,mis:0,none:0};
for(const b of idx){
  out+='\n## '+b.title+'\n';
  let last='';
  for(const s of b.sections){
    if(s.sub!==last){out+='\n**'+s.sub+'**\n';last=s.sub}
    const x=st[s.id]||{ar:0,tr:0,h:0};
    let state;
    if(x.ar&&x.tr&&!x.h){state='كاملة';tot.ok++}
    else if(x.ar){state='ينقصها المعرّب';tot.mis++}
    else{state='غير منقولة';tot.none++}
    out+='- ص '+s.page+' — '+s.title+' — '+state+'\n';
  }
}
out+='\n---\nالإجمالي: كاملة '+tot.ok+' · ينقصها المعرّب '+tot.mis+' · غير منقولة '+tot.none+'\n';
fs.writeFileSync('osama-todo.md',out);console.log(tot);
