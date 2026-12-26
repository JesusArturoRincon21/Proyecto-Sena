/* ============ vistas ============ */
const VIEWS={},AFTER={};
VIEWS.inicio=()=>`<div class="stack">
 <section class="card hero"><div class="row0" style="margin-bottom:12px"><img src="img/logo.png" alt="Logo de Yesid's Treasure"><h2 style="margin:0">Yesid's Treasure · Oro Familiar</h2></div><p>Del material aurífero al oro refinado. Conoce nuestros procesos, consulta los productos y solicita servicios de compra, venta o refinación de oro.</p>
  <div class="row"><a class="btn gold" href="#/oro">Ver proceso de extracción</a><a class="btn" href="#/catalogo">Explorar productos</a></div></section>
 <section class="grid g4">
  <a class="card pcard lnk" href="#/solicitar"><h3>Compra de oro</h3><p class="muted" style="margin:0">Evaluamos tu material y acordamos el valor.</p></a>
  <a class="card pcard lnk" href="#/catalogo"><h3>Venta de oro</h3><p class="muted" style="margin:0">Lingotes, barras y oro en polvo.</p></a>
  <a class="card pcard lnk" href="#/oro"><h3>Refinación</h3><p class="muted" style="margin:0">Del material aurífero al oro de alta pureza.</p></a>
  <a class="card pcard lnk" href="#/galeria"><h3>Producción propia</h3><p class="muted" style="margin:0">Conoce la mina y la planta en fotos y video.</p></a></section>
 <h2 style="margin:0">Módulos de la plataforma</h2>
 <section class="grid g3">
  <div class="card pcard"><h3>Productos de oro</h3><p class="muted" style="margin:0">Consulta precios, quilates y existencias.</p><div><a class="btn dark" href="#/catalogo">Explorar módulo</a></div></div>
  <div class="card pcard"><h3>Servicios y solicitudes</h3><p class="muted" style="margin:0">Compra, venta y refinación de oro.</p><div><a class="btn dark" href="#/solicitar">Explorar módulo</a></div></div>
  <div class="card pcard"><h3>Operación minera</h3><p class="muted" style="margin:0">Producción y personal con acceso por rol.</p><div><a class="btn dark" href="#/login">Explorar módulo</a></div></div></section>
 <section class="callout"><b>Síguenos en nuestras redes sociales.</b><span class="small">Novedades, procesos y contacto directo · <a href="#/redes">Ver redes sociales</a></span></section></div>`;

VIEWS.oro=()=>`<div class="stack">
 <section class="card"><h2>Así obtenemos el oro</h2><p class="muted">Proceso real de Oro Familiar, desde la búsqueda del yacimiento hasta el oro refinado.</p><ol class="steps">${[
 ["Búsqueda del yacimiento","Se buscan indicios de mineral en el sector y se hace un escaneo del terreno para decidir dónde trabajar."],
 ["Perforación y excavación","En montaña se perfora entre 15 y 20 metros. El avance se asegura con tablones de madera para proteger a los trabajadores."],
 ["Extracción del material","Se arranca la roca respetando tiempos de espera de seguridad. Luego los trabajadores recogen el material y revisan si hay rastros de oro y plata."],
 ["Transporte y trituración inicial","La roca sube por polea y vagoneta, se tritura en trozos más pequeños y se lleva en volqueta a la planta: de 4 a 5 toneladas por viaje."],
 ["Molienda en el molino de bolas","El material se carga con pala al molino, llamado trompo, que gira con bolas de hierro. Se vigila el sonido: muy lleno se desborda y muy vacío se oyen las bolas."],
 ["Concentración con tapetes y mecedoras","El oro es pesado y queda en los tapetes: eso es el concentrado. Los tapetes se lavan y se cambian según el horario. Luego pasa por dos mecedoras que separan lo más pesado."],
 ["Bateo y análisis del concentrado","El concentrado se bate y se revisa para saber cuánto oro está dando la mina. Lo que no se aprovecha va a tanques de tratamiento (1 a 2 semanas)."],
 ["Recuperación y lavado","Si la mina da bien, el concentrado se procesa en barriles pequeños durante 1 a 1,5 horas; después se lava y se guardan los residuos para reprocesarlos."],
 ["Fundición, pesaje y refinación","Se funde y se refina el oro. Según el lote salen desde unos 10 g hasta más de 100 g. A veces sale plata asociada, que también se comercializa."]
 ].map((s,i)=>`<li><span class="num">${i+1}</span><div><b>${s[0]}</b><div class="muted">${s[1]}</div></div></li>`).join("")}</ol></section>
 <section class="card"><h2>Del campo a la planta</h2><div class="gal">${[0,1,2,3].map(i=>`<figure><img src="${GAL[i]}" alt="${GCAP[i][1]}" loading="lazy"><figcaption><small>${GCAP[i][0]}</small><b>${GCAP[i][1]}</b></figcaption></figure>`).join("")}</div><div class="row" style="margin-top:14px"><a class="btn" href="#/galeria">Ver videos del proceso</a></div></section>
 <section class="card"><h2>El quilataje expresa la proporción de oro puro</h2><p class="muted">24 quilates representan el oro de mayor pureza. Las aleaciones permiten ajustar resistencia y tonalidad. La pureza final debe confirmarse mediante ensayo técnico.</p>
  <div class="qgrid">${[[10,"Menor proporción de oro, mayor dureza"],[14,"Equilibrio entre dureza y contenido de oro"],[18,"Alta proporción de oro con buena resistencia"],[20,"Alta proporción de oro"],[22,"Oro de alta pureza"],[24,"Oro fino · resultado sujeto a ensayo"]].map(q=>`<div class="card q"><div class="k">${q[0]}k</div><b>${num(PUREZA[q[0]])} % de pureza</b><div class="muted">${q[1]}</div></div>`).join("")}</div></section>
 <section class="card"><h3>Calculadora de oro fino</h3><p class="muted small">Estimación informativa. La pureza final se confirma mediante ensayo.</p>
  <form id="qcalc" class="two" novalidate>${field("peso","Peso (g)",{type:"text",val:"20",ph:"Ej: 20,00"})}${field("k","Quilataje",{opts:Object.keys(PUREZA).map(k=>[k,k+"k"]),val:"18"})}</form>
  <div class="calc" id="qout" style="margin-top:14px"></div><div class="row" style="margin-top:14px"><a class="btn gold" href="#/solicitar?t=Compra%20de%20oro">Solicitar valoración de oro</a></div></section></div>`;
AFTER.oro=()=>{const f=$("#qcalc"),o=$("#qout");const u=()=>{const p=fl(f.peso.value),k=+f.k.value;if(!(p>0)){o.textContent="Introduce un peso mayor que 0.";return}o.textContent=`Oro fino estimado: ${num(p)} g × ${num(PUREZA[k])} % = ${num(p*PUREZA[k]/100)} g`};f.addEventListener("input",u);f.onsubmit=e=>e.preventDefault();u()};

let CATF="Todas",CATQ="";
VIEWS.catalogo=()=>{
 const cats=["Todas",...new Set(S.productos.map(p=>p.cat))];
 const rows=S.productos.filter(p=>(CATF==="Todas"||p.cat===CATF)&&(!CATQ||(p.nombre+p.id+p.cat).toLowerCase().includes(CATQ.toLowerCase())));
 return`<div class="stack"><section class="card"><h2>Catálogo de productos</h2><p class="muted">Precios de ejemplo en pesos colombianos. Confirma disponibilidad y precio al solicitar.</p>
  <div class="row" style="margin:10px 0 14px"><div class="tabs" role="group" aria-label="Categorías">${cats.map(c=>`<button class="tab ${c===CATF?"on":""}" data-act="cat" data-v="${esc(c)}" aria-pressed="${c===CATF}">${esc(c)}</button>`).join("")}</div>
   <div class="f" style="min-width:200px;flex:1;max-width:280px"><label class="sr" for="bq">Buscar</label><input id="bq" type="search" placeholder="Buscar producto…" value="${esc(CATQ)}"></div></div>
  <div class="small muted">${rows.length} producto${rows.length===1?"":"s"} disponible${rows.length===1?"":"s"}</div>
  ${table(["Nombre","Categoría","Quilates","Precio","Stock",""],rows.map(p=>({cells:[`${esc(p.id)} · ${esc(p.nombre)}`,esc(p.cat),p.k+"k",cop(p.precio),p.stock>0?`${p.stock} unidades ${p.stock<=5?'<span class="badge b-warn">Pocas</span>':""}`:'<span class="badge b-bad">Agotado</span>',`<a class="btn sm gold" href="#/solicitar?t=Venta%20de%20oro&ref=${p.id}" ${p.stock>0?"":'aria-disabled="true"'}>Solicitar</a>`]})),{empty:"Ningún producto coincide con la búsqueda."})}</section></div>`};
AFTER.catalogo=()=>{const q=$("#bq");q&&q.addEventListener("input",()=>{CATQ=q.value;const p=q.selectionStart;rerender();const n=$("#bq");n.focus();n.setSelectionRange(p,p)})};

VIEWS.servicios=()=>`<div class="stack"><section class="grid g2">${SERVICIOS.map(s=>`<div class="card pcard"><h2>${s.n}</h2><p style="margin:0">${s.d}</p><b style="color:var(--goldink)">${s.p}</b><div><a class="btn gold" href="#/solicitar?t=${encodeURIComponent(s.n)}">Solicitar servicio</a></div></div>`).join("")}</section>
 <p class="muted small">Las cotizaciones se confirman después de revisar la solicitud. No se realizan cobros en este prototipo.</p></div>`;

const VIDF=["video/recorrido-planta.mp4","video/excavacion.mp4","video/mesa-concentracion.mp4"],POS=["img/poster-recorrido.jpg","img/poster-excavacion.jpg","img/poster-mesa.jpg"];
const VIDS=[["Recorrido por la planta","1:48 · Molino, canaletas y mesas"],["Excavación del yacimiento","0:18 · Corte del terreno y roca con mineral"],["Mesa de concentración","0:32 · Agua sobre la mesa y vista de la planta"]];
function vplay(w,i){w.innerHTML=`<video controls playsinline preload="auto" aria-label="${VIDS[i][0]}" src="${VIDF[i]}"></video><div class="vmsg">Cargando video…</div>`;const v=w.querySelector("video"),msg=w.querySelector(".vmsg");let ok=false;v.addEventListener("loadeddata",()=>{ok=true;msg.remove();v.play().catch(()=>{})});const fail=()=>{if(ok)return;v.remove();msg.innerHTML=`No se pudo reproducir el video aquí. <a download href="${VIDF[i]}">Descargar video</a> o abre esta página en Chrome, Edge o Firefox.`};v.addEventListener("error",fail);setTimeout(fail,9000)}
document.addEventListener("click",e=>{const b=e.target.closest(".vid .play");if(b)vplay(b.closest(".vid"),+b.dataset.v)});
const GCAP=[["Campo","Excavación del yacimiento"],["Planta","Molino de bolas (trompo)"],["Planta","Canaletas con tapetes"],["Planta","Bateo del concentrado"],["Planta","Mecedora"],["Planta","Vista general de la planta"]];
VIEWS.galeria=()=>`<div class="gal">${GCAP.map((c,i)=>`<figure><img src="${GAL[i]}" alt="${c[1]}" loading="lazy"><figcaption><small>${c[0]}</small><b>${c[1]}</b></figcaption></figure>`).join("")}</div><h2 style="margin:26px 0 12px">Videos</h2><div class="gal">${VIDS.map((v,i)=>`<figure><div class="vid"><img src="${POS[i]}" alt="${v[0]}"><button class="play" data-v="${i}" aria-label="Reproducir: ${v[0]}">▶</button></div><figcaption><small>${v[1]}</small><b>${v[0]}</b></figcaption></figure>`).join("")}</div>`;

/* ----- Solicitar ----- */
let SOLF={};
VIEWS.solicitar=()=>{
 const q=new URLSearchParams(location.hash.split("?")[1]||"");
 const tipo=q.get("t")||SOLF.t||"Compra de oro",ref=q.get("ref")||SOLF.ref||"";
 const me=SESSION&&SESSION.cl?cl(SESSION.cl):{};
 return`<div class="grid g2" style="align-items:start">
 <section class="card"><h2>Registrar solicitud</h2><p class="muted">Cada solicitud queda asociada a un cliente, un servicio y, si aplica, a sus productos.</p>
 <form id="sf" novalidate>
  ${field("srv","Servicio",{opts:SERVICIOS.map(s=>s.n),val:tipo})}
  <div class="two">${field("nombre","Nombre completo",{val:me.nombre||"",ph:"Nombre y apellidos"})}${field("doc","Documento",{val:me.doc||"",ph:"Solo números"})}</div>
  <div class="two">${field("correo","Correo electrónico",{type:"email",val:me.correo||"",ph:"nombre@correo.com"})}${field("tel","Teléfono",{type:"tel",val:me.tel||"",ph:"3001234567"})}</div>
  <div id="dyn"></div>
  ${field("obs","Observaciones",{type:"textarea",req:false,ph:"Detalles, fecha preferida…"})}
  <div class="row"><button class="btn gold" type="submit">Enviar solicitud</button><span class="muted small">Los campos con * son obligatorios.</span></div></form></section>
 <div class="stack"><section class="card"><h3>Seguimiento por radicado</h3><p class="muted small">Consulta el estado con tu número de solicitud (ej. SOL-042).</p>
  <form id="tf" class="row" novalidate style="display:flex"><div class="f" style="flex:1;min-width:160px"><label class="sr" for="rad">Radicado</label><input id="rad" placeholder="SOL-042" autocomplete="off"></div><button class="btn dark" type="submit">Consultar</button></form><div id="tres" style="margin-top:12px"></div></section>
 <section class="card"><h3>Contacto del proyecto</h3><p class="muted" style="margin:0">Atención para información de servicios, compra, venta y refinación de oro.</p>
  <p style="margin-bottom:0"><b>Oro Familiar · Yesid's Treasure</b><br><span class="muted">Lunes a viernes · 08:00 a 17:00 (horario de ejemplo)</span></p></section></div></div>`};
AFTER.solicitar=()=>{
 const f=$("#sf");const q=new URLSearchParams(location.hash.split("?")[1]||"");const ref0=q.get("ref")||"";
 const dyn=()=>{const s=f.srv.value;let h="";
  if(s==="Compra de oro"||s==="Refinación")h=`<div class="two">${field("peso",s==="Refinación"?"Peso del material (g)":"Peso bruto (g)",{val:"",ph:"Ej: 20,00"})}${field("k","Quilataje estimado",{opts:Object.keys(PUREZA).map(k=>[k,k+"k"]),val:"18"})}</div>`;
  else h=`<div class="two">${field("ref","Producto",{opts:S.productos.filter(p=>p.stock>0).map(p=>[p.id,`${p.id} · ${p.nombre} (${p.stock} disp.)`]),val:ref0})}${field("cant","Cantidad",{val:"1",type:"number",attrs:'min="1" step="1"'})}</div>`;
  $("#dyn").innerHTML=h};
 dyn();f.srv.addEventListener("change",dyn);
 f.onsubmit=e=>{e.preventDefault();const s=f.srv.value;
  const rules={nombre:v=>v.length<5?"Escribe nombre y apellido.":"",doc:R.doc,correo:R.email,tel:R.tel};
  if(f.peso)rules.peso=R.pos; if(f.cant)rules.cant=v=>{const n=+v;const p=prod(f.ref.value);return!Number.isInteger(n)||n<1?"Cantidad entera mínima 1.":(p&&n>p.stock?`Solo hay ${p.stock} disponibles.`:"")};
  if(!check(f,rules))return;
  let c=S.clientes.find(c=>c.doc===f.doc.value.trim());
  if(!c){c={id:nid("cl","CL-"),nombre:f.nombre.value.trim(),doc:f.doc.value.trim(),correo:f.correo.value.trim(),tel:f.tel.value.trim()};S.clientes.push(c)}
  const sol={id:nid("sol","SOL-"),cl:c.id,srv:s,fecha:today(),estado:"Pendiente",obs:f.obs.value.trim()};
  if(f.peso){sol.peso=fl(f.peso.value);sol.k=+f.k.value}
  if(f.ref){sol.ref=f.ref.value}
  if(f.cant){sol.cant=+f.cant.value}
  S.solicitudes.unshift(sol);save();SOLF={};
  modal(`<h2 style="margin:0 0 6px">Solicitud confirmada</h2><p class="muted">Guarda tu número de radicado para consultar el estado.</p>
   <div class="calc" style="font-size:22px;text-align:center">${sol.id}</div>
   <dl><dt>Cliente</dt><dd>${esc(c.nombre)} (${c.id})</dd><dt>Servicio</dt><dd>${esc(s)}</dd><dt>Estado</dt><dd>${stBadge("Pendiente")}</dd></dl>
   <div class="row"><button class="btn gold" data-close>Entendido</button></div>`);
  f.reset();dyn()};
 $("#tf").onsubmit=e=>{e.preventDefault();const id=$("#rad").value.trim().toUpperCase();const s=S.solicitudes.find(x=>x.id===id);
  $("#tres").innerHTML=!s?`<div class="callout" style="background:var(--badbg);color:var(--bad)">No encontramos la solicitud «${esc(id)||"—"}».</div>`:
  `<div><b>${s.id}</b> · ${esc(s.srv)} · ${s.fecha}</div><div class="tl">${ESTADOS.map((e,i)=>`<div class="${i<=ESTADOS.indexOf(s.estado)?"on":""}">${e}</div>`).join("")}</div>`}};

/* ----- Login y registro ----- */
let AMODE="login";
const PW_RULE=v=>v.length<8?"Mínimo 8 caracteres.":(!/[A-Za-z]/.test(v)||!/\d/.test(v))?"Usa letras y al menos un número.":"";
const CAN_HASH=!!(window.crypto&&crypto.subtle&&crypto.getRandomValues);
async function hashPw(pw,salt){const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+":"+pw));return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,"0")).join("")}
function rndSalt(){const a=new Uint8Array(12);crypto.getRandomValues(a);return [...a].map(b=>b.toString(16).padStart(2,"0")).join("")}
const demoUser=c=>Object.entries(USERS).find(([r,u])=>u.correo===c);
const cuentaDe=c=>(S.cuentas||[]).find(x=>x.correo===c);
function loginForm(){return`<form id="lf" novalidate>${field("correo","Correo electrónico",{type:"email",ph:"nombre@correo.com",attrs:'autocomplete="username"'})}
 <div class="f" data-f="pass"><label for="pass">Contraseña *</label><div class="pw"><input id="pass" name="pass" type="password" autocomplete="current-password" placeholder="Tu contraseña"><button type="button" class="pwt" data-act="togglepw" aria-label="Mostrar contraseña" aria-pressed="false">Mostrar</button></div><span class="e" aria-live="polite"></span></div>
 <div><button type="button" class="linkbtn small" data-act="forgot">¿Olvidaste tu contraseña?</button></div>
 <button class="btn gold" type="submit" style="width:100%">Entrar</button></form>
 <p class="small" style="text-align:center;margin:0">¿Eres cliente nuevo? <button type="button" class="linkbtn" data-act="authmode" data-v="registro">Crear cuenta</button></p>
 <details class="demo"><summary>Cuentas de demostración</summary><p class="muted small" style="margin:8px 0 0">Toca una para rellenar el formulario. La contraseña de ejemplo es <b>Oro12345</b>.</p><div class="demo-list">${Object.keys(USERS).map(r=>`<div><button type="button" class="tab" data-act="demo" data-v="${r}">${ROLE_LABEL[r]}</button><span class="small muted">${esc(USERS[r].desc)}</span></div>`).join("")}</div></details>`}
function registerForm(){return`<form id="rg" novalidate>${field("nombre","Nombre completo",{ph:"Nombre y apellidos"})}
 <div class="two">${field("doc","Documento",{ph:"Solo números"})}${field("tel","Teléfono",{type:"tel",ph:"3001234567"})}</div>
 ${field("correo","Correo electrónico",{type:"email",ph:"nombre@correo.com"})}
 <div class="two">${field("pass","Contraseña",{type:"password",hint:"Mínimo 8 caracteres, con letras y un número.",attrs:'autocomplete="new-password"'})}${field("pass2","Confirmar contraseña",{type:"password",attrs:'autocomplete="new-password"'})}</div>
 <div class="f" data-f="acepto"><label style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input id="acepto" name="acepto" type="checkbox" style="width:auto;margin-top:3px"><span>Autorizo el tratamiento de mis datos personales para gestionar mis solicitudes con Oro Familiar.</span></label><span class="e" aria-live="polite"></span></div>
 <button class="btn gold" type="submit" style="width:100%">Crear cuenta</button></form>
 <p class="small" style="text-align:center;margin:0">¿Ya tienes cuenta? <button type="button" class="linkbtn" data-act="authmode" data-v="login">Inicia sesión</button></p>`}
VIEWS.login=()=>{const reg=AMODE==="registro";return`<div class="auth"><aside class="auth-brand"><img src="img/logo.png" alt="Logo de Yesid's Treasure"><h2>Yesid's Treasure</h2><p>Oro Familiar · compra, venta y refinación de oro.</p><img class="auth-photo" src="${GAL[1]}" alt="Molino de bolas de la planta"></aside>
 <section class="auth-form"><h2>${reg?"Crea tu cuenta":"Bienvenido"}</h2><p class="muted">${reg?"Regístrate como cliente para seguir el estado de tus solicitudes.":"Ingresa con tu correo y contraseña."}</p>${reg?registerForm():loginForm()}</section></div>`};
AFTER.login=()=>{const f=$("#lf"),g=$("#rg");
 if(f)f.onsubmit=async e=>{e.preventDefault();
  if(!check(f,{correo:R.email,pass:v=>v?"":"Este campo es obligatorio."}))return;
  const correo=f.correo.value.trim().toLowerCase(),pw=f.pass.value,btn=f.querySelector("button[type=submit]");
  btn.disabled=true;btn.textContent="Entrando…";let user=null;const d=demoUser(correo);
  if(d){if(pw.length>=8)user={rol:d[0],nombre:d[1].nombre,cl:d[1].cl,tr:d[1].tr}}
  else{const c=cuentaDe(correo);if(c&&CAN_HASH&&await hashPw(pw,c.salt)===c.hash)user={rol:"cliente",nombre:c.nombre,cl:c.cl}}
  btn.disabled=false;btn.textContent="Entrar";
  if(!user){setErr(f,"pass","Correo o contraseña incorrectos.");toast("Acceso inválido: revisa tus datos.",true);return}
  setSession(user);toast("Bienvenido/a, "+user.nombre);const to=PENDING&&allowed(PENDING)?PENDING:defaultHome();PENDING=null;go(to)};
 if(g)g.onsubmit=async e=>{e.preventDefault();
  if(!check(g,{nombre:v=>v.length<5?"Escribe nombre y apellido.":"",doc:R.doc,tel:R.tel,
   correo:v=>R.email(v)||((demoUser(v.toLowerCase())||cuentaDe(v.toLowerCase()))?"Ese correo ya tiene una cuenta.":""),
   pass:v=>v?PW_RULE(v):"Este campo es obligatorio.",pass2:v=>v!==g.pass.value?"Las contraseñas no coinciden.":"",
   acepto:(v,el)=>el.checked?"":"Debes autorizar el tratamiento de datos."}))return;
  if(!CAN_HASH){toast("Este navegador no permite crear cuentas seguras. Ábrelo en Chrome, Edge o Firefox.",true);return}
  const correo=g.correo.value.trim().toLowerCase(),doc=g.doc.value.trim();
  let c=S.clientes.find(x=>x.doc===doc);
  if(c&&String(c.correo).toLowerCase()!==correo){setErr(g,"doc","Ese documento ya está registrado con otro correo.");g.doc.focus();return}
  if(!c){c={id:nid("cl","CL-"),nombre:g.nombre.value.trim(),doc,correo,tel:g.tel.value.trim()};S.clientes.push(c)}
  const salt=rndSalt();(S.cuentas=S.cuentas||[]).push({correo,nombre:c.nombre,cl:c.id,desde:today(),salt,hash:await hashPw(g.pass.value,salt)});save();
  setSession({rol:"cliente",nombre:c.nombre,cl:c.id});toast("Cuenta creada. ¡Bienvenido/a, "+c.nombre+"!");go("cuenta")}};

/* ----- Cliente ----- */
VIEWS.cuenta=()=>{const me=SESSION.cl;const ss=S.solicitudes.filter(s=>s.cl===me);
 return`<div class="stack"><section class="card"><div class="row"><h2 style="margin:0;flex:1">Mis solicitudes</h2><a class="btn gold" href="#/solicitar">Nueva solicitud</a></div><p class="muted">Puedes cancelar una solicitud mientras esté pendiente.</p>
 ${table(["Solicitud","Servicio","Fecha","Estado","Acciones"],ss.map(s=>({cells:[s.id,esc(s.srv),s.fecha,stBadge(s.estado),s.estado==="Pendiente"?delBtn("solicitud",s.id,s.id,"Cancelar"):"—"]})),{empty:"Aún no tienes solicitudes."})}</section></div>`};

/* ----- Perfil del cliente ----- */
VIEWS.perfil=()=>{const me=SESSION.cl,c=S.clientes.find(x=>x.id===me),cu=S.cuentas.find(x=>x.cl===me);
 if(!c)return`<div class="stack"><section class="card"><h2>Perfil no disponible</h2><p class="muted">No encontramos tu ficha de cliente. Comunícate con Oro Familiar.</p></section></div>`;
 const ss=S.solicitudes.filter(s=>s.cl===me),n=e=>ss.filter(s=>s.estado===e).length,ini=c.nombre.split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
 return`<div class="stack"><section class="card prof"><div class="avatar" aria-hidden="true">${esc(ini)}</div><div><h2 style="margin:0">${esc(c.nombre)}</h2><div class="row" style="gap:8px;margin-top:6px"><span class="badge b-ok">✓ Cliente registrado</span><span class="small muted">${esc(c.id)} · ${cu?"Cliente desde "+esc(cu.desde||"—"):"Cuenta de demostración"}</span></div></div></section>
 <section class="grid g3"><div class="card kpi"><div class="n">${n("Pendiente")}</div><div class="l">Pendientes</div></div><div class="card kpi"><div class="n">${n("En proceso")}</div><div class="l">En proceso</div></div><div class="card kpi"><div class="n">${n("Finalizada")}</div><div class="l">Finalizadas</div></div></section>
 <div class="grid g2" style="align-items:start"><section class="card"><h3>Mis datos</h3><dl><dt>Documento</dt><dd>${esc(c.doc)}</dd><dt>Correo</dt><dd>${esc(c.correo||"—")}</dd></dl>
  <form id="pef" novalidate>${field("nombre","Nombre completo",{val:c.nombre})}${field("tel","Teléfono",{type:"tel",val:c.tel||""})}<div><button class="btn gold" type="submit">Guardar cambios</button></div></form></section>
 <section class="card">${cu?`<h3>Cambiar contraseña</h3><form id="pwf" novalidate>${field("actual","Contraseña actual",{type:"password",attrs:'autocomplete="current-password"'})}${field("nueva","Nueva contraseña",{type:"password",hint:"Mínimo 8 caracteres, con letras y un número.",attrs:'autocomplete="new-password"'})}${field("nueva2","Confirmar nueva contraseña",{type:"password",attrs:'autocomplete="new-password"'})}<div><button class="btn gold" type="submit">Actualizar contraseña</button></div></form>`
  :`<h3>Contraseña</h3><p class="muted">Esta es una cuenta de demostración. Crea tu propia cuenta desde «Iniciar sesión → Crear cuenta» para gestionar tu contraseña.</p>`}</section></div>
 ${cu?`<section class="card"><h3>Eliminar mi cuenta</h3><p class="muted">Se elimina tu acceso a la plataforma. Tus solicitudes se conservan en Oro Familiar.</p><button class="btn danger" data-act="delcuenta">Eliminar mi cuenta</button></section>`:""}</div>`};
AFTER.perfil=()=>{const c=S.clientes.find(x=>x.id===SESSION.cl),cu=S.cuentas.find(x=>x.cl===SESSION.cl);if(!c)return;
 $("#pef").onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f,{nombre:v=>v.length<5?"Escribe nombre y apellido.":"",tel:R.tel}))return;
  c.nombre=f.nombre.value.trim();c.tel=f.tel.value.trim();if(cu)cu.nombre=c.nombre;setSession({...SESSION,nombre:c.nombre});save();userChip();toast("Datos actualizados");rerender()};
 const g=$("#pwf");if(g)g.onsubmit=async e=>{e.preventDefault();
  if(!check(g,{actual:R.req,nueva:v=>v?PW_RULE(v):"Este campo es obligatorio.",nueva2:v=>v!==g.nueva.value?"Las contraseñas no coinciden.":""}))return;
  if(!CAN_HASH){toast("Este navegador no permite cambiar la contraseña. Ábrelo en Chrome, Edge o Firefox.",true);return}
  if(await hashPw(g.actual.value,cu.salt)!==cu.hash){setErr(g,"actual","La contraseña actual no es correcta.");g.actual.focus();return}
  cu.salt=rndSalt();cu.hash=await hashPw(g.nueva.value,cu.salt);save();toast("Contraseña actualizada");rerender()}};

/* ----- Redes sociales ----- */
const REDES=[
 {id:"whatsapp",n:"WhatsApp",d:"Escríbenos para cotizar o resolver tus dudas.",ph:"Número, ej: 3001234567",c:"#25a244"},
 {id:"facebook",n:"Facebook",d:"Novedades y publicaciones de Oro Familiar.",ph:"https://facebook.com/tu-pagina",c:"#1877f2"},
 {id:"instagram",n:"Instagram",d:"Fotos y videos de la mina y la planta.",ph:"https://instagram.com/tu-cuenta",c:"#d6296b"},
 {id:"tiktok",n:"TikTok",d:"Videos cortos del proceso del oro.",ph:"https://tiktok.com/@tu-cuenta",c:"#222"},
 {id:"youtube",n:"YouTube",d:"Videos completos de nuestros procesos.",ph:"https://youtube.com/@tu-canal",c:"#d62828"}];
const REDES_URL={}; /* enlaces oficiales para todos los visitantes: p. ej. REDES_URL.instagram="https://instagram.com/..." */
function redUrl(r){const v=String(S.redes[r.id]||REDES_URL[r.id]||"").trim();if(!v)return"";
 if(/^https:\/\//i.test(v))return v;if(r.id==="whatsapp"){const d=v.replace(/\D/g,"");if(d.length>=7)return"https://wa.me/"+(d.length===10?"57"+d:d)}return""}
VIEWS.redes=()=>{const adm=isAdm();
 return`<div class="stack"><section class="card"><h2>Síguenos y escríbenos</h2><p class="muted">Encuentra a Oro Familiar en nuestras redes sociales.</p>
 <div class="grid g3">${REDES.map(r=>{const u=redUrl(r);return`<div class="card social"><div class="sico" style="background:${r.c}" aria-hidden="true">${r.n[0]}</div><h3 style="margin:0">${r.n}</h3><p class="muted" style="margin:0">${r.d}</p>
  <div class="row">${u?`<a class="btn gold sm" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Abrir ${r.n}</a>`:`<span class="badge b-gray">Próximamente</span>`}${adm&&S.redes[r.id]?delBtn("red",r.id,"el enlace de "+r.n):""}</div></div>`}).join("")}</div></section>
 ${adm?`<section class="card"><h3>Editar enlaces</h3><p class="muted small">Escribe el enlace completo (https://…). Para WhatsApp basta el número. En esta demostración los cambios se guardan solo en este navegador; para publicarlos a todos los visitantes se fijan en el código.</p>
  <form id="rdf" novalidate><div class="grid g2">${REDES.map(r=>field(r.id,r.n,{ph:r.ph,val:S.redes[r.id]||"",req:false})).join("")}</div><div><button class="btn gold" type="submit">Guardar enlaces</button></div></form></section>`:""}</div>`};
AFTER.redes=()=>{const f=$("#rdf");if(!f)return;f.onsubmit=e=>{e.preventDefault();const rules={};
 REDES.forEach(r=>{rules[r.id]=v=>!v?"":/^https:\/\/\S+\.\S+/i.test(v)?"":(r.id==="whatsapp"&&/^[\d\s+]{7,15}$/.test(v))?"":(r.id==="whatsapp"?"Escribe un número o un enlace https://.":"El enlace debe empezar por https://.")});
 if(!check(f,rules))return;REDES.forEach(r=>{const v=f[r.id].value.trim();if(v)S.redes[r.id]=v;else delete S.redes[r.id]});save();toast("Enlaces guardados");rerender()}};

/* ----- Resumen ----- */
VIEWS.resumen=()=>{const pend=S.solicitudes.filter(s=>s.estado==="Pendiente").length,low=S.productos.filter(p=>p.stock<=5).length,g=S.lotes.reduce((a,l)=>a+l.g,0);
 const kp=SESSION.rol==="trabajador"?[[S.lotes.length,"Lotes registrados"],[num(g,1)+" g","Oro producido (lotes)"]]:[[pend,"Solicitudes pendientes"],[S.clientes.filter(c=>esRegistrado(c.id)).length+" / "+S.clientes.length,"Clientes con cuenta"],[low,"Productos con stock ≤ 5"],[num(g,1)+" g","Oro producido (lotes)"]];
 return`<div class="stack"><section class="grid ${kp.length===2?"g2":"g4"}">${kp.map(k=>`<div class="card kpi"><div class="n">${k[0]}</div><div class="l">${k[1]}</div></div>`).join("")}</section>
 ${SESSION.rol!=="trabajador"?`<section class="card"><h2>Solicitudes recientes</h2>${table(["Solicitud","Cliente","Servicio","Fecha","Estado"],S.solicitudes.slice(0,5).map(s=>({cells:[s.id,esc(cl(s.cl).nombre),esc(s.srv),s.fecha,stBadge(s.estado)]})))}<div class="row" style="margin-top:8px"><a class="btn dark" href="#/solicitudes">Ver todas</a></div></section>`:`<section class="callout"><b>Hola, ${esc(SESSION.nombre)}</b>Registra tu jornada en «Mi jornada» y la producción diaria en «Producción».</section>`}</div>`};

/* ----- Solicitudes ----- */
let SOLFIL="Todas";
VIEWS.solicitudes=()=>{const c=e=>S.solicitudes.filter(s=>s.estado===e).length;const rows=S.solicitudes.filter(s=>SOLFIL==="Todas"||s.estado===SOLFIL);
 return`<div class="stack"><section class="grid g3">${ESTADOS.map(e=>`<div class="card kpi"><div class="n">${c(e)}</div><div class="l">${e==="Pendiente"?"Pendientes":e==="En proceso"?"En proceso":"Finalizadas"}</div></div>`).join("")}</section>
 <section class="card"><div class="row"><h2 style="margin:0;flex:1">Solicitudes</h2><a class="btn gold" href="#/solicitar">Registrar solicitud</a></div><p class="muted">Consulta y seguimiento por estado. Haz clic en una fila para ver el detalle.</p>
 <div class="tabs" role="group" aria-label="Filtrar por estado" style="margin-bottom:10px">${["Todas",...ESTADOS].map(e=>`<button class="tab ${e===SOLFIL?"on":""}" data-act="solfil" data-v="${e}" aria-pressed="${e===SOLFIL}">${e} · ${e==="Todas"?S.solicitudes.length:c(e)}</button>`).join("")}</div>
 ${table(actCol(["Solicitud","Cliente","Servicio","Fecha","Estado"]),rows.map(s=>({cls:"click",attr:`data-act="soldet" data-v="${s.id}" tabindex="0"`,cells:[s.id,esc(cl(s.cl).nombre),esc(s.srv),s.fecha,stBadge(s.estado),...delC("solicitud",s.id,s.id)]})),{empty:"No hay solicitudes en este estado."})}</section></div>`};
function solDetail(id){const s=S.solicitudes.find(x=>x.id===id);if(!s)return;const c=cl(s.cl);const item=s.ref?prod(s.ref):null;
 modal(`<div class="row"><h2 style="margin:0;flex:1">${s.id} · ${esc(s.srv)}</h2>${stBadge(s.estado)}</div>
 <dl><dt>Cliente</dt><dd>${esc(c.nombre)} (${s.cl})</dd><dt>Contacto</dt><dd>${esc(c.correo||"")} · ${esc(c.tel||"")}</dd><dt>Fecha</dt><dd>${s.fecha}</dd>
 ${item?`<dt>Producto</dt><dd>${esc(item.id+" · "+item.nombre)}${s.cant?" × "+s.cant:""}</dd>`:""}
 ${s.peso?`<dt>Material</dt><dd>${num(s.peso)} g · ${s.k}k</dd>`:""}<dt>Observaciones</dt><dd>${esc(s.obs||"—")}</dd></dl>
 <div class="f"><label for="nst">Cambiar estado</label><select id="nst">${ESTADOS.map(e=>`<option ${e===s.estado?"selected":""}>${e}</option>`).join("")}</select></div>
 <div class="row" style="margin-top:14px"><button class="btn gold" data-act="solsave" data-v="${s.id}">Guardar estado</button><button class="btn" data-close>Cerrar</button></div>`)}

/* ----- Clientes ----- */
VIEWS.clientes=()=>`<div class="stack"><section class="card"><h2>Directorio de clientes</h2><p class="muted">La solicitud y la compra conservan el identificador del cliente.</p>
 ${table(actCol(["Cliente","Nombre completo","Documento","Correo electrónico","Cuenta"]),S.clientes.map(c=>({cls:"click",attr:`data-act="cldet" data-v="${c.id}" tabindex="0"`,cells:[c.id,esc(c.nombre),esc(c.doc),esc(c.correo),esRegistrado(c.id)?'<span class="badge b-ok">✓ Registrado</span>':'<span class="badge b-gray">Sin cuenta</span>',...delC("cliente",c.id,c.nombre)]})))}</section>
 <div class="row"><a class="btn gold" href="#/solicitar">Registrar cliente y solicitud</a><a class="btn" href="#/solicitudes">Consultar solicitudes</a></div></div>`;
function clDetail(id){const c=cl(id);const ss=S.solicitudes.filter(s=>s.cl===id);
 modal(`<h2 style="margin:0">Ficha del cliente · ${id}</h2><dl><dt>Nombre</dt><dd>${esc(c.nombre)}</dd><dt>Documento</dt><dd>${esc(c.doc)}</dd><dt>Teléfono</dt><dd>${esc(c.tel||"—")}</dd><dt>Correo</dt><dd>${esc(c.correo)}</dd>
 <dt>Solicitudes</dt><dd>${ss.map(s=>s.id+" ("+s.estado+")").join(", ")||"—"}</dd></dl><button class="btn" data-close>Cerrar</button>`)}

/* ----- Inventario ----- */
VIEWS.inventario=()=>{const tot=S.productos.reduce((a,p)=>a+p.stock,0),low=S.productos.filter(p=>p.stock<=5).length;const adm=SESSION.rol==="administrador"||SESSION.rol==="vendedor";
 return`<div class="stack"><section class="grid g3"><div class="card kpi"><div class="n">${S.productos.length}</div><div class="l">Productos</div></div><div class="card kpi"><div class="n">${tot}</div><div class="l">Unidades disponibles</div></div><div class="card kpi"><div class="n">${low}</div><div class="l">Productos con stock ≤ 5</div></div></section>
 <div class="split"><section class="card"><h2>Inventario de productos</h2><p class="muted">Existencias de ejemplo. Ajusta el stock con − y +${SESSION.rol==="administrador"?" o quita un producto con Quitar":""}.</p>
 ${table(["Producto","Categoría","Quilates","Precio COP","Stock",...(isAdm()?["Acciones"]:[])],S.productos.map(p=>({cells:[esc(p.id+" · "+p.nombre),esc(p.cat),p.k+"k",cop(p.precio),`<span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm" data-act="stk" data-v="${p.id}" data-d="-1" aria-label="Restar una unidad a ${esc(p.nombre)}">−</button><b style="min-width:26px;text-align:center">${p.stock}</b><button class="btn sm" data-act="stk" data-v="${p.id}" data-d="1" aria-label="Sumar una unidad a ${esc(p.nombre)}">+</button>${p.stock<=5?'<span class="badge b-warn">Bajo</span>':""}</span>`,...delC("producto",p.id,p.nombre)]})))}</section>
 <section class="card"><h3>Agregar producto</h3><form id="pf" novalidate><div class="two">${field("nombre","Nombre",{ph:"Ej: Lingote 1 oz"})}${field("cat","Categoría",{ph:"Ej: Lingotes"})}</div>
 <div class="two">${field("k","Quilates",{opts:Object.keys(PUREZA).map(k=>[k,k+"k"]),val:"18"})}${field("precio","Precio (COP)",{ph:"Ej: 1500000"})}</div>${field("stock","Stock inicial",{val:"1",type:"number",attrs:'min="0" step="1"'})}
 <div><button class="btn gold" type="submit">Agregar al inventario</button></div></form></section></div></div>`};
AFTER.inventario=()=>{const f=$("#pf");f.onsubmit=e=>{e.preventDefault();if(!check(f,{nombre:R.req,cat:R.req,precio:R.pos,stock:v=>(!/^\d+$/.test(v)?"Número entero ≥ 0.":"")}))return;
 const p={id:nid("pr","PR-"),nombre:f.nombre.value.trim(),cat:f.cat.value.trim(),k:+f.k.value,precio:Math.round(fl(f.precio.value)),stock:+f.stock.value};S.productos.push(p);save();toast(p.id+" agregado al inventario");rerender()}};

/* ----- Compras y refinación ----- */
VIEWS.compras=()=>{const libres=S.solicitudes.filter(s=>s.srv==="Compra de oro"&&!S.compras.some(c=>c.sol===s.id));const sinref=S.compras.filter(c=>!c.ref);
 return`<div class="stack"><div class="grid g2" style="align-items:start">
 <section class="card"><h2>Registrar compra de oro</h2><p class="muted">Asociada a una solicitud de compra.</p>
 ${libres.length?`<form id="cf" novalidate>${field("sol","Solicitud de compra",{opts:libres.map(s=>[s.id,`${s.id} · ${cl(s.cl).nombre}`])})}
  ${field("peso","Peso bruto (g)",{hint:"Debe ser mayor que 0.",val:""})}<div class="two">${field("k","Quilataje",{opts:Object.keys(PUREZA).map(k=>[k,k+"k"]),val:"18",hint:"Entre 10k y 24k."})}${field("pur","Pureza (%)",{val:"75",hint:"Mayor que 0 y hasta 100."})}</div>
  ${field("valor","Valor acordado (COP)",{ph:"Ej: 6000000"})}<div class="calc" id="cc">Oro fino teórico: —</div><div><button class="btn gold" type="submit">Guardar compra</button></div></form>`
 :`<div class="nodata">No hay solicitudes de «Compra de oro» pendientes de registrar. Crea una desde «Solicitar servicio».</div>`}</section>
 <section class="card"><h2>Resultado de refinación</h2><p class="muted">Asociado a una compra.</p>
 ${sinref.length?`<form id="rff" novalidate>${field("co","Compra",{opts:sinref.map(c=>[c.id,`${c.id} · ${num(c.peso)} g · ${c.k}k`])})}${field("rec","Oro recuperado (g)",{hint:"No debe superar el peso de entrada."})}${field("pf","Pureza final (%)",{val:"99,90",hint:"Resultado confirmado mediante ensayo."})}
  ${field("fecha","Fecha del proceso",{type:"date",val:todayIso()})}<div class="calc" id="rc">Oro fino recuperado: —</div><div><button class="btn gold" type="submit">Guardar resultado</button></div></form>`
 :`<div class="nodata">Todas las compras ya tienen resultado de refinación.</div>`}</section></div>
 <section class="card"><h2>Compras registradas</h2>${table(actCol(["Compra","Solicitud","Cliente","Material","Valor","Refinación"]),S.compras.map(c=>{const t=c.peso*c.pureza/100;let r="<span class='badge b-warn'>Pendiente</span>";if(c.ref){const fino=c.ref.rec*c.ref.pf/100;r=`${num(fino,4)} g fino · ${num(fino/t*100)} % recuperación · pérdida ${num(t-fino,4)} g`}return{cells:[c.id,c.sol,esc(cl(c.cl).nombre),`${num(c.peso)} g · ${c.k}k · ${num(c.pureza)} %`,cop(c.valor),r,...delC("compra",c.id,c.id)]}}),{empty:"Aún no hay compras."})}</section></div>`};
AFTER.compras=()=>{
 const f=$("#cf");if(f){const u=()=>{const p=fl(f.peso.value),pu=fl(f.pur.value);$("#cc").textContent=p>0&&pu>0?`Oro fino teórico: ${num(p)} × ${num(pu)} % = ${num(p*pu/100)} g`:"Oro fino teórico: —"};
  f.k.addEventListener("change",()=>{f.pur.value=String(PUREZA[f.k.value]).replace(".",",");u()});f.addEventListener("input",u);
  const fillSol=()=>{const s=S.solicitudes.find(x=>x.id===f.sol.value);if(s&&s.peso){f.peso.value=String(s.peso).replace(".",",");f.k.value=String(s.k);f.pur.value=String(PUREZA[s.k]).replace(".",",")}u()};f.sol.addEventListener("change",fillSol);fillSol();
  f.onsubmit=e=>{e.preventDefault();if(!check(f,{peso:R.pos,pur:R.pct,valor:R.pos}))return;const s=S.solicitudes.find(x=>x.id===f.sol.value);
   const c={id:nid("co","CO-"),sol:s.id,cl:s.cl,peso:fl(f.peso.value),k:+f.k.value,pureza:fl(f.pur.value),valor:Math.round(fl(f.valor.value)),fecha:today(),ref:null};S.compras.push(c);if(s.estado==="Pendiente")s.estado="En proceso";save();toast(c.id+" registrada");rerender()}}
 const g=$("#rff");if(g){const u=()=>{const c=S.compras.find(x=>x.id===g.co.value),r=fl(g.rec.value),p=fl(g.pf.value);if(!c||!(r>0)||!(p>0)){$("#rc").textContent="Oro fino recuperado: —";return}const t=c.peso*c.pureza/100,fi=r*p/100;$("#rc").innerHTML=`Oro fino recuperado: ${num(fi,4)} g<br>Recuperación de fino: ${num(fi/t*100)} %<br>Pérdida de fino: ${num(t-fi,4)} g`};g.addEventListener("input",u);
  g.onsubmit=e=>{e.preventDefault();const c=S.compras.find(x=>x.id===g.co.value);if(!check(g,{rec:v=>{const n=fl(v);return R.pos(v)||(n>c.peso?"No debe superar el peso de entrada ("+num(c.peso)+" g).":"")},pf:R.pct,fecha:R.req}))return;
   c.ref={rec:fl(g.rec.value),pf:fl(g.pf.value),fecha:isoToEs(g.fecha.value)};const s=S.solicitudes.find(x=>x.id===c.sol);if(s)s.estado="Finalizada";save();toast("Refinación registrada para "+c.id);rerender()}}};

/* ----- Producción ----- */
let PRF={k:"Todos",desde:""};
VIEWS.produccion=()=>{const rows=S.lotes.filter(l=>(PRF.k==="Todos"||String(l.k)===PRF.k));const tot=rows.reduce((a,l)=>a+l.g,0);
 return`<div class="stack"><div class="grid g2" style="align-items:start"><section class="card"><h2>Registrar producción diaria</h2><p class="muted">Introduce los datos del mineral concentrado tras el lavado físico.</p>
 <form id="lf2" novalidate>${field("g","Masa en gramos (g)",{ph:"Escribe los gramos…"})}<div class="two">${field("k","Pureza estimada (quilataje)",{opts:Object.keys(PUREZA).map(k=>[k,k+" quilates"]),val:"24"})}${field("fecha","Fecha",{type:"date",val:todayIso()})}</div>${field("proc","Procedencia",{ph:"Ej: Concentrado pesado"})}
 <div><button class="btn gold" type="submit">Guardar registro oficial</button></div></form></section>
 <section class="card"><h2>Historial de producción</h2><p class="muted">Filtra por quilataje.</p><div class="tabs" role="group" aria-label="Filtrar por quilataje" style="margin-bottom:10px">${["Todos","24","18","14"].map(k=>`<button class="tab ${PRF.k===k?"on":""}" data-act="prf" data-v="${k}" aria-pressed="${PRF.k===k}">${k==="Todos"?"Todos":k+"k"}</button>`).join("")}</div>
 <div class="calc" style="margin-bottom:8px">${rows.length} lote${rows.length===1?"":"s"} · ${num(tot,1)} g en total</div>
 ${table(actCol(["Lote","Gramos","Pureza","Procedencia","Fecha"]),rows.map(l=>({cells:[l.id,num(l.g,1)+" g",l.k+"K",esc(l.proc),l.fecha,...delC("lote",l.id,l.id)]})),{empty:"Sin lotes para este filtro."})}</section></div></div>`};
AFTER.produccion=()=>{const f=$("#lf2");f.onsubmit=e=>{e.preventDefault();if(!check(f,{g:R.pos,proc:R.req,fecha:R.req}))return;
 const l={id:nid("lot","LOT-"+new Date().getFullYear()+"-",2),g:fl(f.g.value),k:+f.k.value,proc:f.proc.value.trim(),fecha:isoToEs(f.fecha.value)};S.lotes.unshift(l);save();toast(l.id+" guardado");rerender()}};

/* ----- Jornada (trabajador) ----- */
VIEWS.jornada=()=>{const me=SESSION.tr,t=trab(me),mine=S.asist.filter(a=>a.tr===me);const open=mine.find(a=>a.fecha===today()&&!a.out);
 return`<div class="stack"><div class="grid g2" style="align-items:start"><section class="card"><h2>Registrar asistencia diaria</h2><p class="muted">Bitácora de entradas y salidas del operario (verificación biométrica simulada).</p>
 <form id="af" novalidate>${field("cod","Código del trabajador",{val:me,ph:"Ej: TR-001"})}<div class="row"><button class="btn gold" type="button" data-act="marcar" data-v="in">Marcar entrada</button><button class="btn dark" type="button" data-act="marcar" data-v="out">Marcar salida</button></div></form>
 <p class="muted small" style="margin-bottom:0">${open?"Entrada registrada hoy a las "+open.in+". Falta marcar salida.":"Aún no has marcado entrada hoy."}</p></section>
 <section class="card"><h2>Mi turno</h2><dl><dt>Trabajador</dt><dd>${esc(t.nombre)}</dd><dt>Cargo</dt><dd>${esc(t.cargo||"—")}</dd><dt>Departamento</dt><dd>${esc(t.dep||"—")}</dd><dt>Turno</dt><dd>${esc(t.turno||"—")}</dd></dl></section></div>
 <section class="card"><h2>Mis registros</h2>${table(["Fecha","Entrada","Salida"],mine.slice().reverse().map(a=>({cells:[a.fecha,a.in||"—",a.out||"—"]})),{empty:"Sin registros."})}</section></div>`};

/* ----- Personal (admin) ----- */
const TURNOS={Diurno:"06:00 - 14:00 · Lunes a viernes · Operación estándar de lavado y pesaje.",Tarde:"14:00 - 22:00 · Lunes a viernes · Procesamiento, mantenimiento y seguridad.",Especial:"08:00 - 16:00 · Fines de semana · Turno técnico rotativo."};
let PTAB="trab";
VIEWS.personal=()=>{const tabs=[["trab","Trabajadores"],["hor","Horarios y asistencia"],["pag","Pagos y bonificaciones"]];
 let body="";
 if(PTAB==="trab")body=`<section class="card"><h2>Personal de la mina</h2>${table(["Código","Nombre","Cargo","Departamento","Estado","Acciones"],S.trab.map(t=>({cells:[t.id,esc(t.nombre),esc(t.cargo),esc(t.dep),stBadge(t.estado),delBtn("trab",t.id,t.nombre)]})))}</section>
  <section class="card"><h3>Registrar trabajador</h3><form id="tf2" novalidate><div class="two">${field("nombre","Nombre completo",{})}${field("cargo","Cargo",{ph:"Ej: Operario de lavado"})}</div><div class="two">${field("dep","Departamento",{ph:"Ej: Cribado"})}${field("turno","Turno",{opts:Object.keys(TURNOS)})}</div><div><button class="btn gold" type="submit">Dar de alta</button></div></form></section>`;
 if(PTAB==="hor")body=`<div class="grid g2" style="align-items:start"><section class="card"><h2>Horarios de trabajo</h2><div class="stack" style="gap:10px">${Object.entries(TURNOS).map(([k,v])=>`<div class="card" style="padding:14px 16px;background:var(--field)"><b>${k}</b><div class="muted">${v}</div><div class="small" style="margin-top:6px">${S.trab.filter(t=>t.turno===k).map(t=>esc(t.nombre)).join(", ")||"Sin asignados"}</div></div>`).join("")}</div></section>
  <section class="card"><h2>Asignar turno</h2><form id="hf" novalidate>${field("tr","Trabajador",{opts:S.trab.map(t=>[t.id,t.nombre])})}${field("turno","Turno",{opts:Object.keys(TURNOS)})}<div><button class="btn gold" type="submit">Asignar</button></div></form></section></div>
  <section class="card"><h2>Asistencia registrada</h2>${table(["Trabajador","Fecha","Entrada","Salida"],S.asist.slice().reverse().map(a=>({cells:[esc(a.tr+" · "+trab(a.tr).nombre),a.fecha,a.in||"—",a.out||"—"]})),{empty:"Sin registros."})}</section>`;
 if(PTAB==="pag")body=`<div class="grid g2" style="align-items:start"><section class="card"><h2>Registrar pago o bono</h2><form id="pgf" novalidate>${field("tr","Trabajador",{opts:S.trab.map(t=>[t.id,t.nombre])})}${field("tipo","Concepto",{opts:["Sueldo base","Bono pureza oro","Horas extra"]})}${field("valor","Valor (COP)",{val:"1450000"})}<div><button class="btn gold" type="submit">Registrar</button></div></form></section>
  <section class="card"><h2>Erogaciones registradas</h2><p class="muted">Total: <b>${cop(S.pagos.reduce((a,p)=>a+p.valor,0))}</b></p>${table(["Código","Trabajador","Concepto","Valor","Fecha","Acciones"],S.pagos.map(p=>({cells:[p.id,esc(trab(p.tr).nombre),esc(p.tipo),`<b style="color:var(--goldink)">${cop(p.valor)}</b>`,p.fecha,delBtn("pago",p.id,p.id)]})))}</section></div>`;
 return`<div class="stack"><div class="tabs" role="tablist">${tabs.map(t=>`<button class="tab ${PTAB===t[0]?"on":""}" role="tab" aria-selected="${PTAB===t[0]}" data-act="ptab" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>${body}</div>`};
AFTER.personal=()=>{
 let f=$("#tf2");if(f)f.onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f,{nombre:v=>v.length<5?"Escribe nombre y apellido.":"",cargo:R.req,dep:R.req}))return;const t={id:nid("tr","TR-"),nombre:f.nombre.value.trim(),cargo:f.cargo.value.trim(),dep:f.dep.value.trim(),estado:"Activo",turno:f.turno.value};S.trab.push(t);save();toast(t.id+" registrado");rerender()};
 f=$("#hf");if(f)f.onsubmit=e=>{e.preventDefault();const f=e.target;trab(f.tr.value).turno=f.turno.value;save();toast("Turno asignado");rerender()};
 f=$("#pgf");if(f)f.onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f,{valor:R.pos}))return;const b=f.tipo.value.startsWith("Bono");S.pagos.unshift({id:b?nid("bon","BON-"):nid("pay","PAY-"),tr:f.tr.value,tipo:f.tipo.value,valor:Math.round(fl(f.valor.value)),fecha:today()});save();toast("Pago registrado");rerender()}};

/* ----- Presupuesto ----- */
VIEWS.presupuesto=()=>{const ga=S.gastos.reduce((a,g)=>a+g.v,0),pa=S.pagos.reduce((a,p)=>a+p.valor,0),disp=S.presupuesto-ga-pa;
 return`<div class="stack"><section class="grid g3"><div class="card kpi"><div class="n" style="font-size:24px">${cop(S.presupuesto)}</div><div class="l">Presupuesto general</div></div><div class="card kpi"><div class="n" style="font-size:24px">${cop(ga+pa)}</div><div class="l">Gastos y nómina</div></div><div class="card kpi"><div class="n" style="font-size:24px;color:${disp<0?"var(--bad)":"var(--ok)"}">${cop(disp)}</div><div class="l">Fondos disponibles</div></div></section>
 <div class="grid g2" style="align-items:start"><section class="card"><h2>Registro de gastos</h2><p class="muted">Egresos por combustible, herramientas y mantenimiento de maquinaria.</p>${table(["Concepto","Detalle","Valor","Fecha","Acciones"],S.gastos.map(g=>({cells:[esc(g.c),esc(g.d),cop(g.v),g.fecha,delBtn("gasto",g.id,g.id)]})))}
  <form id="gf" novalidate style="margin-top:12px"><div class="two">${field("c","Concepto",{opts:["Combustible","Herramientas","Mantenimiento","Otros"]})}${field("v","Valor (COP)",{ph:"Ej: 300000"})}</div>${field("d","Detalle",{ph:"Descripción breve"})}<div><button class="btn gold" type="submit">Añadir gasto</button></div></form></section>
 <section class="card"><h2>Novedades operativas</h2><p class="muted">Reportes del estado técnico de la mina.</p><div class="stack" style="gap:8px">${S.nov.map(n=>`<div class="callout" style="background:var(--badbg);color:var(--bad)"><b style="font-weight:600">${esc(n.t)}</b><span class="small">${n.fecha}</span><span>${delBtn("novedad",n.id,n.id)}</span></div>`).join("")}</div>
  <form id="nf" novalidate style="margin-top:12px">${field("t","Nueva novedad",{ph:"Ej: Falla en banda transportadora"})}<div><button class="btn dark" type="submit">Reportar</button></div></form></section></div></div>`};
AFTER.presupuesto=()=>{let f=$("#gf");f.onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f,{v:R.pos,d:R.req}))return;S.gastos.unshift({id:nid("gas","GA-"),c:f.c.value,d:f.d.value.trim(),v:Math.round(fl(f.v.value)),fecha:today()});save();toast("Gasto registrado");rerender()};
 f=$("#nf");f.onsubmit=e=>{e.preventDefault();const f=e.target;if(!check(f,{t:R.req}))return;S.nov.unshift({id:nid("nov","NV-"),t:f.t.value.trim(),fecha:today()});save();toast("Novedad reportada");rerender()}};
