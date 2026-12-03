const BD=["....","m.m.",".tm.","t.m.","ttm.","tmm.","mttt","tttt","ttt.","tmt.","mt..","tt..","tm..","mt.m","tt.m","tm.m","m.mt","..mt",".mmt","m.tt","..tt",".mtt","m.tm","..tm",".mtm",".tmt",".ttt",".ttm","..m.",".mm.","t...","....",".m..","t..m","...m",".m.m"];
const FT=[["Tahoma",1,"004B6B43",22],["Tahoma",1,"004B6B43",18],["Tahoma",0,"004B6B43",10],["Tahoma",0,"00000000",11],["Tahoma",0,"004B6B43",12]];
const XF=[[0,0,""],[1,1,"c"],[0,2,""],[1,3,"c"],[2,4,"c"],[2,5,"c"],[3,6,"c"],[3,7,"c"],[0,8,""],[0,9,""],[4,10,"c"],[4,11,"c"],[4,12,"c"],[4,13,"c"],[4,14,"c"],[4,15,"c"],[5,16,"c"],[0,17,""],[0,18,""],[0,25,""],[0,3,""],[0,28,""],[0,29,""],[4,19,"l"],[0,20,""],[0,21,""],[0,26,""],[3,30,"l"],[0,31,""],[0,32,""],[0,30,""],[4,22,"l"],[0,23,""],[0,24,""],[0,27,""],[0,33,""],[0,34,""],[0,35,""],[3,0,"l"]];
function stylesXml(){
  const col='<color rgb="004B6B43"/>',nm={t:'thin',m:'medium'};
  const fonts='<font><name val="Calibri"/><family val="2"/><color theme="1"/><sz val="11"/><scheme val="minor"/></font>'+FT.map(([n,b,c,s])=>`<font><name val="${n}"/>${b?'<b val="1"/>':''}<color rgb="${c}"/><sz val="${s}"/></font>`).join('');
  const borders=BD.map(s=>'<border>'+['left','right','top','bottom'].map((k,i)=>s[i]==='.'?'':`<${k} style="${nm[s[i]]}">${col}</${k}>`).join('')+'</border>').join('');
  const xfs=XF.map(([f,b,a])=>`<xf numFmtId="0" fontId="${f}" fillId="0" borderId="${b}" xfId="0"`+(a?` applyAlignment="1"><alignment horizontal="${a==='c'?'center':'left'}" vertical="center"/></xf>`:'/>')).join('');
  return '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="'+(FT.length+1)+'">'+fonts+'</fonts><fills count="2"><fill><patternFill/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="'+BD.length+'">'+borders+'</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+XF.length+'">'+xfs+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
}
const RW=[[1,2,3,2,3,2,3,2,3,2,3,2,3,2,3,2,3,2,3,2,4,5],[6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,9],[10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12],[13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[16,17,17,17,17,17,17,18,0,16,17,17,17,17,17,19,20,21,21,21,21,22],[23,24,24,24,24,24,24,25,0,23,24,24,24,24,24,26,27,28,28,28,28,29],[23,24,24,24,24,24,24,25,0,23,24,24,24,24,24,26,30,28,28,28,28,29],[31,32,32,32,32,32,32,33,0,31,32,32,32,32,32,34,35,36,36,36,36,37],[38,0,0,0,0,0,0,0,0,38,0,0,0,0,0,0,38,0,0,0,0,0]];
const SM=[0,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,4,5,6,7,6,7,7,7,8,9].map(i=>RW[i]);
const HT=[36.0,20.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,10.0,22.0,19.0,19.0,19.0,19.0,19.0,19.0,19.0,22.0];
function latin1(u){let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return s}
function u8FromLatin1(s){const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
function enc8(s){return new TextEncoder().encode(s)}
function crcTable(){const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t}
const CRC_T=crcTable();
function crc32(u){let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRC_T[(c^u[i])&0xff]^(c>>>8);return(c^0xffffffff)>>>0}
function writeZip(items){
  const out=[];let off=0;const cds=[];
  for(const it of items){
    const nb=u8FromLatin1(it.name),crc=crc32(it.data),sz=it.data.length;
    const h=new Uint8Array(30),d=new DataView(h.buffer);
    d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint16(6,0,true);d.setUint16(8,0,true);
    d.setUint16(10,0x2100,true);d.setUint16(12,0xD0A7,true);d.setUint32(14,crc,true);d.setUint32(18,sz,true);d.setUint32(22,sz,true);
    d.setUint16(26,nb.length,true);d.setUint16(28,0,true);
    out.push(h,nb,it.data);
    const c=new Uint8Array(46),dc=new DataView(c.buffer);
    dc.setUint32(0,0x02014b50,true);dc.setUint16(4,20,true);dc.setUint16(6,20,true);dc.setUint16(8,0,true);dc.setUint16(10,0,true);
    dc.setUint16(12,0x2100,true);dc.setUint16(14,0xD0A7,true);dc.setUint32(16,crc,true);dc.setUint32(20,sz,true);dc.setUint32(24,sz,true);
    dc.setUint16(28,nb.length,true);dc.setUint32(38,0x1800000,true);dc.setUint32(42,off,true);
    cds.push([c,nb]);off+=30+nb.length+sz;
  }
  const cdSize=cds.reduce((a,[c,nb])=>a+46+nb.length,0);
  const e=new Uint8Array(22),de=new DataView(e.buffer);
  de.setUint32(0,0x06054b50,true);de.setUint16(8,items.length,true);de.setUint16(10,items.length,true);
  de.setUint32(12,cdSize,true);de.setUint32(16,off,true);
  out.push(...cds.flat(),e);
  const total=out.reduce((a,b)=>a+b.length,0),res=new Uint8Array(total);let q=0;
  for(const b of out){res.set(b,q);q+=b.length}
  return res;
}
function escXml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function colName(i){let s='';while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function canonTod(n){return String(n).split('').sort().join('')}
function isValid3(e){return e&&/^\d{3}$/.test(e.number)&&/^\d{3}$/.test(e.entered_number)&&(e.type==='ตรง'||e.type==='โต๊ด')&&(e.type==='ตรง'||e.number===canonTod(e.entered_number))&&Number.isFinite(e.amount)&&e.amount>0&&Math.abs(e.amount*100-Math.round(e.amount*100))<1e-6}
function validate3(entries){const bad=entries.find(e=>!isValid3(e));if(bad)throw new Error('ข้อมูลรายการ 3 ตัวไม่ถูกต้อง: '+(bad.entered_number||'?'))}
function sheetName3(slip){
  const d=String(slip.date||'').split('-');
  let s=(d.length===3?`${d[2]}-${d[1]}-${Number(d[0])+543} `:'')+String(slip.name||'').trim();
  s=s.replace(/[\\\/\?\*\[\]:]/g,' ').replace(/\s+/g,' ').trim();
  if(!s)s='3 ตัว';
  return s.slice(0,31);
}
function sheetXml3(slip,entries3){
  const xml=String.raw;
  let h='';
  h+=xml`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`;
  h+=xml`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">`;
  h+=xml`<sheetPr><outlinePr summaryBelow="1" summaryRight="1"/><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:V38"/>`;
  h+=xml`<sheetViews><sheetView showGridLines="1" workbookViewId="0"><selection activeCell="A1" sqref="A1"/></sheetView></sheetViews>`;
  h+=xml`<sheetFormatPr baseColWidth="8" defaultRowHeight="15"/>`;
  h+='<cols>';for(let i=1;i<=20;i++)h+=xml`<col width="7" customWidth="1" min="${i}" max="${i}"/>`;h+=xml`<col width="14.5" customWidth="1" min="21" max="21"/><col width="14.5" customWidth="1" min="22" max="22"/></cols>`;
  const cells=new Map();
  const sOf=ref=>{const m=/^([A-Z]+)(\d+)$/.exec(ref);let n=0;for(const ch of m[1])n=n*26+ch.charCodeAt(0)-64;return SM[Number(m[2])-1][n-1]};
  const put=(ref,_s,inner)=>cells.set(ref,`<c r="${ref}" s="${sOf(ref)}"${inner!==undefined?` t="inlineStr"><is><t xml:space="preserve">${escXml(inner)}</t></is></c>`:'/>'}`);
  const putNum=(ref,_s,v)=>cells.set(ref,`<c r="${ref}" s="${sOf(ref)}"><v>${v}</v></c>`);
  for(let d=0;d<=9;d++){
    const c1=colName(1+d*2),c2=colName(2+d*2);
    put(c1+'1','38',String(d));put(c2+'1','2');
    put(c1+'2','3','เลข');put(c2+'2','3','บาท');
  }
  put('U1','1','โต๊ด');put('V1','4','โต๊ด');
  for(let r=3;r<=29;r++)for(let c=1;c<=22;c++)put(colName(c)+r,String(c===22?12:(c===1?10:11)));
  const grp=(a,b,t)=>{put(colName(a)+'30','13',t);for(let c=a+1;c<=b;c++)put(colName(c)+'30','14');};
  grp(1,8,'วิ่ง - บน');grp(10,16,'วิ่ง - ล่าง');
  const zone=[[1,8],[10,16]];
  for(const [a,b] of zone)for(let r=31;r<=37;r++)for(let c=a;c<=b;c++)put(colName(c)+r,String(r===37?'36':'35'));
  put('Q31','30','  ส่งเงิน = .......................................');
  for(let c=18;c<=22;c++)put(colName(c)+'31','31');
  put('Q33','32','  ลายเซ็น........................................');
  for(let c=18;c<=22;c++)put(colName(c)+'33','33');
  put('A38','34','ไม่ชัดเจนไม่จ่าย');put('J38','34','ขายเกินไม่รับผิดชอบ');put('Q38','34','เลขนอกตารางไม่จ่าย');
  const straights=entries3.filter(e=>e.type==='ตรง').sort((a,b)=>a.number.localeCompare(b.number));
  const tods=entries3.filter(e=>e.type==='โต๊ด');
  const usedRows=new Map();let straightOverflow=0;
  for(const e of straights){
    const u=Number(e.number[2]),used=usedRows.get(u)||0;
    if(used>=27){straightOverflow++;continue}
    usedRows.set(u,used+1);
    const r=3+used,c1=colName(1+u*2),c2=colName(2+u*2);
    put(c1+r,'5',e.entered_number);putNum(c2+r,'5',e.amount);
  }
  const todSort=[...tods].sort((a,b)=>b.amount-a.amount||a.number.localeCompare(b.number));
  let uText='',vText='',todOverflow=0;
  for(const e of todSort){
    const seg=`${e.entered_number} = ${e.amount}`;
    if(uText==='')uText=seg;
    else if(vText==='')vText=seg;
    else todOverflow++;
  }
  if(uText)put('U3','37',uText);if(vText)put('V3','37',vText);
  const notes=[];
  if(todOverflow>0)notes.push(`โต๊ดเกินช่อง +${todOverflow} ตัว`);
  if(straightOverflow>0)notes.push(`ตรงเกินช่อง +${straightOverflow} ตัว`);
  if(notes.length)put('Q33','32','  ลายเซ็น........................................ ('+notes.join(' ')+')');
  for(let r=1;r<=38;r++)for(let c=1;c<=22;c++){const ref=colName(c)+r;if(!cells.has(ref)&&sOf(ref)>0)put(ref,0)}
  h+='<sheetData>';
  for(let r=1;r<=38;r++){
    let row=`<row r="${r}" ht="${HT[r-1]}" customHeight="1">`;
    for(let c=1;c<=22;c++){const cc=cells.get(colName(c)+r);if(cc)row+=cc}
    h+=row+'</row>';
  }
  h+='</sheetData>';
  const merges=['A1:B1','C1:D1','E1:F1','G1:H1','I1:J1','K1:L1','M1:N1','O1:P1','Q1:R1','S1:T1','A30:H30','J30:P30'];
  for(let r=31;r<=38;r++){merges.push(`A${r}:H${r}`,`J${r}:P${r}`)}
  merges.push('Q31:V31','Q33:V33','Q38:V38');
  h+=`<mergeCells count="${merges.length}">`+merges.map(m=>`<mergeCell ref="${m}"/>`).join('')+'</mergeCells>';
  h+=xml`<pageMargins left="0.3" right="0.3" top="0.3" bottom="0.3" header="0.1" footer="0.1"/>`;
  h+=xml`<pageSetup orientation="landscape" paperSize="8" fitToHeight="1" fitToWidth="1"/>`;
  h+='</worksheet>';
  return h;
}
function buildXlsx3(slip,entries3){
  validate3(entries3);
  const sheet=sheetXml3(slip,entries3);
  if(sheet.includes('NaN')||sheet.includes('undefined'))throw new Error('sheet xml ผิดปกติ');
  const hdr='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const RT='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const parts=[
    ['[Content_Types].xml',hdr+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels',hdr+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RT+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml',hdr+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="'+RT+'"><bookViews><workbookView activeTab="0"/></bookViews><sheets><sheet name="ตารางจดเลข" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels',hdr+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RT+'/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+RT+'/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml',stylesXml()],
    ['xl/worksheets/sheet1.xml',sheet],
  ];
  return writeZip(parts.map(([name,txt])=>({name,data:enc8(txt)})));
}
if(typeof module!=='undefined')module.exports={buildXlsx3,sheetXml3,writeZip,crc32,sheetName3};
