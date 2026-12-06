/* ============ helpers de datos ============ */
const cl=id=>S.clientes.find(c=>c.id===id)||{nombre:"—"};
const prod=id=>S.productos.find(p=>p.id===id);
const trab=id=>S.trab.find(t=>t.id===id)||{nombre:"—"};
const stBadge=e=>`<span class="badge ${{Pendiente:"b-warn","En proceso":"b-info",Finalizada:"b-ok",Activo:"b-ok","En descanso":"b-gray"}[e]||"b-gray"}">${esc(e)}</span>`;
function table(cols,rows,opt={}){
 if(!rows.length)return`<div class="nodata">${opt.empty||"Sin registros."}</div>`;
 return`<div class="tw"><table><thead><tr>${cols.map(c=>`<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr ${r.attr||""} class="${r.cls||""}">${r.cells.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
function toast(m,bad){const t=document.createElement("div");t.className="t"+(bad?" bad":"");t.textContent=m;$("#toast").append(t);while($("#toast").children.length>3)$("#toast").firstChild.remove();setTimeout(()=>t.remove(),3800)}
function modal(html){$("#mbox").innerHTML=html;$("#modal").classList.add("on");const b=$("#mbox [data-close]");b&&b.focus()}
function closeModal(){$("#modal").classList.remove("on")}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"||e.target.closest("[data-close]"))closeModal()});
addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
/* validación */
function field(id,label,{type="text",ph="",hint="",val="",opts,req=true,attrs=""}={}){
 const inner=opts?`<select id="${id}" name="${id}" ${attrs}>${opts.map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}" ${String(v)===String(val)?"selected":""}>${esc(t)}</option>`}).join("")}</select>`
 :type==="textarea"?`<textarea id="${id}" name="${id}" rows="3" placeholder="${esc(ph)}" ${attrs}>${esc(val)}</textarea>`
 :`<input id="${id}" name="${id}" type="${type}" placeholder="${esc(ph)}" value="${esc(val)}" ${attrs}>`;
 return`<div class="f" data-f="${id}"><label for="${id}">${label}${req?" *":""}</label>${inner}${hint?`<span class="h">${hint}</span>`:""}<span class="e" aria-live="polite"></span></div>`}
function setErr(form,id,msg){const f=$(`[data-f="${id}"]`,form);if(!f)return;f.classList.toggle("err",!!msg);$(".e",f).textContent=msg||""}
function check(form,rules){let ok=true,first=null;for(const[id,fn]of Object.entries(rules)){const el=form.elements[id];if(!el)continue;const m=fn(el.value.trim(),el);setErr(form,id,m);if(m){ok=false;first=first||el}}first&&first.focus();return ok}
const R={req:v=>v?"":"Este campo es obligatorio.",
 email:v=>!v?"Este campo es obligatorio.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?"":"Introduce un correo con formato válido.",
 tel:v=>!v?"Este campo es obligatorio.":/^\d{7,10}$/.test(v.replace(/\s/g,""))?"":"Teléfono de 7 a 10 dígitos.",
 doc:v=>!v?"Este campo es obligatorio.":/^\d{6,12}$/.test(v)?"":"Documento de 6 a 12 dígitos.",
 pos:v=>{const n=parseFloat(String(v).replace(",","."));return!v?"Este campo es obligatorio.":(isNaN(n)||n<=0)?"Debe ser mayor que 0.":""},
 pct:v=>{const n=parseFloat(String(v).replace(",","."));return!v?"Este campo es obligatorio.":(isNaN(n)||n<=0||n>100)?"Mayor que 0 y hasta 100.":""}};
const fl=v=>parseFloat(String(v).replace(",","."));

/* ============ quitar registros ============ */
const isAdm=()=>!!SESSION&&SESSION.rol==="administrador";
const delBtn=(k,id,lab,txt="Quitar")=>`<button class="btn sm danger" data-act="del" data-k="${k}" data-v="${esc(id)}" aria-label="${txt} ${esc(lab)}">${txt}</button>`;
const delC=(k,id,lab)=>isAdm()?[delBtn(k,id,lab)]:[];
const actCol=c=>isAdm()?[...c,"Acciones"]:c;
const esRegistrado=id=>S.cuentas.some(c=>c.cl===id)||Object.values(USERS).some(u=>u.cl===id);
const DEL={
 producto:{t:"producto",get:id=>prod(id),nm:p=>p.id+" · "+p.nombre,
  info:p=>{const n=S.solicitudes.filter(s=>s.ref===p.id&&s.estado!=="Finalizada").length;return"Tiene "+p.stock+" unidad(es) en stock."+(n?" Hay "+n+" solicitud(es) abiertas que lo usan.":"")},
  rm:p=>{S.productos=S.productos.filter(x=>x.id!==p.id)}},
 cliente:{t:"cliente",get:id=>S.clientes.find(c=>c.id===id),nm:c=>c.id+" · "+c.nombre,
  info:c=>{const n=S.solicitudes.filter(s=>s.cl===c.id).length;return(n?"Tiene "+n+" solicitud(es) registradas; se conservan sin nombre de cliente. ":"")+(S.cuentas.some(x=>x.cl===c.id)?"También se elimina su cuenta de acceso.":"")},
  rm:c=>{S.clientes=S.clientes.filter(x=>x.id!==c.id);S.cuentas=S.cuentas.filter(x=>x.cl!==c.id)}},
 solicitud:{t:"solicitud",get:id=>S.solicitudes.find(s=>s.id===id),nm:s=>s.id+" · "+s.srv,
  info:s=>{const c=S.compras.find(x=>x.sol===s.id);return c?"También se quita la compra "+c.id+" asociada.":""},
  rm:s=>{S.solicitudes=S.solicitudes.filter(x=>x.id!==s.id);S.compras=S.compras.filter(x=>x.sol!==s.id)}},
 compra:{t:"compra",get:id=>S.compras.find(c=>c.id===id),nm:c=>c.id+" · "+num(c.peso)+" g · "+c.k+"k",
  info:c=>"La solicitud "+c.sol+" volverá a estado Pendiente.",
  rm:c=>{S.compras=S.compras.filter(x=>x.id!==c.id);const s=S.solicitudes.find(x=>x.id===c.sol);if(s)s.estado="Pendiente"}},
 lote:{t:"lote de producción",get:id=>S.lotes.find(l=>l.id===id),nm:l=>l.id+" · "+num(l.g,1)+" g",rm:l=>{S.lotes=S.lotes.filter(x=>x.id!==l.id)}},
 trab:{t:"trabajador",get:id=>S.trab.find(t=>t.id===id),nm:t=>t.id+" · "+t.nombre,
  info:t=>{const n=S.pagos.filter(p=>p.tr===t.id).length;return"Se quitan sus registros de asistencia."+(n?" Sus "+n+" pago(s) quedan registrados sin nombre.":"")},
  rm:t=>{S.trab=S.trab.filter(x=>x.id!==t.id);S.asist=S.asist.filter(a=>a.tr!==t.id)}},
 pago:{t:"pago",get:id=>S.pagos.find(p=>p.id===id),nm:p=>p.id+" · "+p.tipo+" · "+cop(p.valor),rm:p=>{S.pagos=S.pagos.filter(x=>x.id!==p.id)}},
 gasto:{t:"gasto",get:id=>S.gastos.find(g=>g.id===id),nm:g=>g.id+" · "+g.c+" · "+cop(g.v),rm:g=>{S.gastos=S.gastos.filter(x=>x.id!==g.id)}},
 novedad:{t:"novedad",get:id=>S.nov.find(n=>n.id===id),nm:n=>n.id+" · "+n.t,rm:n=>{S.nov=S.nov.filter(x=>x.id!==n.id)}},
 red:{t:"enlace de red social",get:id=>REDES.find(r=>r.id===id&&S.redes[r.id]),nm:r=>r.n,rm:r=>{delete S.redes[r.id]}}};
function canDel(k,it){if(isAdm())return true;return k==="solicitud"&&!!SESSION&&SESSION.rol==="cliente"&&it.cl===SESSION.cl&&it.estado==="Pendiente"}
