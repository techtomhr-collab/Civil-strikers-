/* Result PDF: builds a print page with the logo on top of every page and a light "Civil Strikers" behind the text.
   The browser's own "Save as PDF" writes the file, so Hindi text and formulas stay sharp. */
(()=>{
const root=document.currentScript.src.replace(/print\.js.*/,''),AB=['ABCDE','abcd'];
const CSS=`#pr{display:none}
.pdfb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}.pdfb .tool{flex:1 1 140px;width:auto;margin:0}.pdfb .tool:first-child{background:var(--y);border-color:var(--y);color:var(--k,#15191c)}.pdfh{font-size:14.5px;color:var(--mut);margin:4px 0 0}
@page{size:A4;margin:10mm 11mm 14mm;@bottom-left{content:"civilstrikers.com";font:9pt Barlow,sans-serif;color:#666}@bottom-right{content:"Page " counter(page) " of " counter(pages);font:9pt Barlow,sans-serif;color:#666}}
@media print{html.pr{color-scheme:light!important;background:#fff!important}
html.pr body{display:block!important;background:#fff!important;padding:0!important;margin:0!important;min-width:0!important}
html.pr body>*:not(#pr){display:none!important}
html.pr #pr{display:block;position:relative;font:10.5pt/1.45 Barlow,Mukta,sans-serif;color:#15191c;-webkit-print-color-adjust:exact;print-color-adjust:exact}
#pr .wm{position:fixed;left:0;right:0;top:0;height:100vh;display:flex;align-items:center;justify-content:center;z-index:0;pointer-events:none}
#pr .wm b{font:800 74pt/1 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.02em;white-space:nowrap;color:#15191c;opacity:.075;transform:rotate(-38deg)}
#pr table{position:relative;z-index:1;width:100%;border-collapse:collapse;table-layout:fixed}#pr>table>*>tr>*{border:0!important;color:#15191c}#pr td,#pr th{padding:0;text-align:left;font-weight:400}
#pr thead{display:table-header-group}#pr .hd{display:flex;align-items:center;gap:9px;border-bottom:2.5pt solid #fec20e;padding-bottom:6px;margin-bottom:10px}
#pr .hd img{width:36px;height:36px;border-radius:8px}#pr .hd b{font:800 17pt/1 "Barlow Condensed",Barlow,sans-serif}#pr .hd span{margin-left:auto;text-align:right;font-size:9.5pt;color:#444}
#pr .sm{border:1px solid #cfcfca;border-radius:8px;padding:10px 12px;margin-bottom:12px;break-inside:avoid}#pr .sm h1{font:800 19pt/1.15 "Barlow Condensed",Barlow,Mukta,sans-serif;margin:0 0 6px}#pr .sm div{display:flex;flex-wrap:wrap;gap:4px 22px}#pr .sm i{font-style:normal}#pr .sm i b{font-weight:700}
#pr .pq{padding:8px 0 10px;border-bottom:1px solid #d9d9d4;break-inside:avoid}#pr .pq.big{break-inside:auto}#pr .pq.big .pk{break-inside:avoid}
#pr .ph{display:flex;gap:8px;break-after:avoid}#pr .ph>b{flex:none;min-width:24px;font-weight:700}#pr .ph>div{flex:1;min-width:0}
#pr .pt{font-weight:600;white-space:pre-line}#pr .pt.m{white-space:normal}#pr .pg2{font-size:8.5pt;color:#666}
#pr .po{display:grid;grid-template-columns:1fr 1fr;gap:3px 14px;margin:5px 0 5px 32px;padding:0;list-style:none}#pr .po li{display:flex;gap:6px;padding:1px 6px;border:1px solid transparent;border-radius:5px;min-width:0}#pr .po li>b{flex:none}
#pr .po .ok{border-color:#15803d;color:#0f5c2c;font-weight:600}#pr .po .bad{border-color:#c62828;color:#a31919}
#pr .po .on{border-color:#777;font-weight:600}#pr .pv{margin:0 0 4px 32px;font-weight:700}#pr .pv.g{color:#0f6b31}#pr .pv.r{color:#b71c1c}#pr .pv.b{color:#555}
#pr .pe{margin-left:32px;font-size:9.8pt;overflow-wrap:anywhere}#pr .pe *{overflow:visible!important}#pr .pe ul{margin:0;padding-left:15px}#pr .pe li{padding:0;line-height:1.45}#pr .pe .y{font-weight:700;list-style:none;margin-left:-15px;padding:0}#pr .pe .y b{background:none}
#pr .pe .cd,#pr .pe .bk,#pr .pe .nx,#pr .pe .an{background:none;break-inside:avoid;margin-top:6px}#pr .pe dl{font-size:9.2pt;line-height:1.3;border-bottom-width:1px}#pr .pe dl.d4{grid-template-columns:1.15fr 1fr 1.15fr 1fr}#pr .pe dt,#pr .pe dd{padding:2.5px 7px}#pr .pe .cd td,#pr .pe .cd th{padding:2.5px 9px!important;font-size:9.2pt;border-top:1px solid #ddd}#pr .pe .ch,#pr .pe .cb,#pr .pe .nh{padding:3px 9px;font-size:9.5pt}}`;
document.head.append(Object.assign(document.createElement('style'),{textContent:CSS}));
const V={r:'Right',w:'Wrong',l:'Left blank'},NM={'':'Full paper',r:'Right answers',w:'Wrong answers',l:'Left blank',e:'Not attempted (E)'};
const inApp=/; wv\)|FBAN|FBAV|Instagram|Telegram|Line\//.test(navigator.userAgent)||typeof window.print!=='function';
/* c: {r,w,l} counts */
window.csPdfBar=c=>`<h3 style="margin-top:14px">Save as PDF</h3><div class="pdfb"><button class="tool" data-pdf="">Full paper</button>${[['w','Wrong answers'],['r','Right answers'],['e','Not attempted (E)'],['l','Left blank']].filter(x=>c[x[0]]).map(x=>`<button class="tool" data-pdf="${x[0]}">${x[1]} (${c[x[0]]})</button>`).join('')}</div><p class="pdfh">${inApp?'Open this page in Chrome to save the PDF. This app does not allow it.':'In the next window choose “Save as PDF”.'}</p>`;
let old='';
const clean=()=>{const p=document.getElementById('pr');if(!p)return;p.remove();document.documentElement.classList.remove('pr');document.title=old};
/* d: {title, facts:[[value,label]], math, qs:[{n, m:'r'|'w'|'l'|'', q, g, o:[{h,c}], v, e}]} ; q, o.h and e are ready HTML */
window.csPdf=async(d,f)=>{clean();const l=d.qs.filter(q=>!f||q.m===f);old=document.title;
 const p=document.createElement('div');p.id='pr';
 p.innerHTML=`<div class="wm" aria-hidden="true"><b>CIVIL STRIKERS</b></div><table><thead><tr><th><div class="hd"><img src="${root}icon-192.png" alt=""><b>Civil Strikers</b><span>${d.title}<br>${NM[f]}</span></div></th></tr></thead><tbody><tr><td><div class="sm"><h1>${d.title}${f?': '+NM[f].toLowerCase():''}</h1><div>${d.facts.map(x=>`<i><b>${x[0]}</b> ${x[1]}</i>`).join('')}</div></div></td></tr>${l.map(q=>`<tr><td><div class="pq${d.math||q.h?' big':''}"><div class="pk"><div class="ph"><b>${q.n}.</b><div><div class="pt${d.math||q.h?' m':''}">${q.q}</div>${q.g?`<div class="pg2">${q.g}</div>`:''}</div></div><ul class="po">${q.o.map((o,i)=>`<li class="${o.c}"><b>(${AB[d.math?1:0][i]})</b><span>${o.h}</span>${o.c==='ok'?' ✔':o.c==='bad'?' ✘':''}</li>`).join('')}</ul><p class="pv ${{r:'g',w:'r'}[q.m]||'b'}">${q.v}</p></div><div class="pe">${q.e}</div></div></td></tr>`).join('')}</tbody></table>`;
 /* short value lists go in two pairs per row, long ones and formulas keep the full width */
 p.querySelectorAll('.pe dl').forEach(x=>{if(!x.querySelector('math,svg,img')&&[...x.children].every(y=>y.textContent.length<56))x.className='d4'});
 document.body.append(p);document.documentElement.classList.add('pr');
 document.title=('Civil Strikers - '+d.title+' - '+NM[f]).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ');
 try{await p.querySelector('img').decode()}catch(e){}try{await document.fonts.ready}catch(e){}
 window.print();
 /* phones return from print() at once, so the print page is removed only at the next touch */
 setTimeout(()=>addEventListener('pointerdown',clean,{once:true,capture:true}),800)};
})();
