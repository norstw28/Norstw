const assert=require('assert');
const {buildXlsx3,sheetXml3}=require('./xlsx3.js');
let pass=0,fail=0;
function T(n,f){try{f();pass++;console.log('OK  ',n)}catch(e){fail++;console.log('FAIL',n,e.message)}}
const slip={date:'2026-11-28',name:'สมชาย'};
const e=[
  {type:'ตรง',number:'005',entered_number:'005',amount:5},
  {type:'ตรง',number:'123',entered_number:'123',amount:50},
  {type:'ตรง',number:'321',entered_number:'321',amount:20},
  {type:'ตรง',number:'456',entered_number:'456',amount:100},
  {type:'ตรง',number:'999',entered_number:'999',amount:1200.5},
  {type:'โต๊ด',number:'123',entered_number:'321',amount:50},
  {type:'โต๊ด',number:'789',entered_number:'789',amount:20},
];
const buf=buildXlsx3(slip,e);
T('zip signature',()=>{assert.strictEqual(buf[0],0x50);assert.strictEqual(buf[1],0x4b)});
const xml=sheetXml3(slip,e);
T('no undefined/NaN',()=>{assert(!xml.includes('undefined'));assert(!xml.includes('NaN'))});
T('sheetData opened and closed',()=>{assert(xml.includes('<sheetData>'));assert(xml.includes('</sheetData>'))});
T('straight 005 under last digit 5 at K3, baht as number',()=>{
  assert(/<c r="K3" s="\d+" t="inlineStr"><is><t xml:space="preserve">005<\/t><\/is><\/c>/.test(xml));
  assert(/<c r="L3" s="\d+"><v>5<\/v><\/c>/.test(xml));
});
T('straight 999 decimal baht kept',()=>{assert(/<c r="T3" s="\d+"><v>1200.5<\/v><\/c>/.test(xml))});
T('tod fills U3 then U4',()=>{
  assert(/<c r="U3" s="\d+" t="inlineStr"><is><t xml:space="preserve">321 = 50<\/t><\/is><\/c>/.test(xml));
  assert(/<c r="U4" s="\d+" t="inlineStr"><is><t xml:space="preserve">789 = 20<\/t><\/is><\/c>/.test(xml));
  assert(!xml.includes('5000'));assert(!xml.includes('2000'));
});
const tods55=[];
for(let a=0;a<=9&&tods55.length<55;a++)for(let b=a;b<=9&&tods55.length<55;b++)for(let c=b;c<=9&&tods55.length<55;c++){
  const s=''+a+b+c;tods55.push({type:'โต๊ด',number:s,entered_number:s,amount:100-tods55.length});
}
const xml54=sheetXml3(slip,tods55.slice(0,54));
T('54 tods fit U3:U29 and V3:V29 with no overflow',()=>{
  assert(!xml54.includes('โต๊ดเกินช่อง'));
  assert(/<c r="U29" s="\d+" t="inlineStr">/.test(xml54));
  assert(/<c r="V3" s="\d+" t="inlineStr">/.test(xml54));
  assert(/<c r="V29" s="\d+" t="inlineStr">/.test(xml54));
});
const xml55=sheetXml3(slip,tods55);
T('55th tod triggers overflow +1',()=>{assert(xml55.includes('โต๊ดเกินช่อง +1 ตัว'))});
const full=[];
for(let n=0;n<1000;n++){const s=String(n).padStart(3,'0');full.push({type:'ตรง',number:s,entered_number:s,amount:1})}
const xmlFull=sheetXml3(slip,full);
T('full grid overflow warning +730',()=>{assert(xmlFull.includes('ตรงเกินช่อง +730 ตัว'))});
T('full grid valid markers',()=>{assert(!xmlFull.includes('undefined'));assert(!xmlFull.includes('NaN'));assert(xmlFull.includes('<sheetData>')&&xmlFull.includes('</sheetData>'))});
T('invalid entry throws',()=>{
  let threw=false;
  try{buildXlsx3(slip,[{type:'โต๊ด',number:'321',entered_number:'321',amount:5}])}catch(x){threw=true}
  assert(threw);
});
T('tod canonical accepted',()=>{
  let threw=false;
  try{buildXlsx3(slip,[{type:'โต๊ด',number:'123',entered_number:'321',amount:5}])}catch(x){threw=true}
  assert(!threw);
});
console.log('passed',pass,'failed',fail);if(fail)process.exit(1);
