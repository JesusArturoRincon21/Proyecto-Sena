/* ============ eventos globales ============ */
document.addEventListener("click",e=>{const el=e.target.closest("[data-act]");if(!el)return;const a=el.dataset.act,v=el.dataset.v;
 if(a==="cat"){CATF=v;rerender()}
else if(a==="demo"){const u=USERS[v],f=$("#lf");f.correo.value=u.correo;f.pass.value="Oro12345";setErr(f,"correo","");setErr(f,"pass","");f.pass.focus()}
 else if(a==="togglepw"){const i=el.parentElement.querySelector("input"),show=i.type==="password";i.type=show?"text":"password";el.textContent=show?"Ocultar":"Mostrar";el.setAttribute("aria-pressed",String(show));el.setAttribute("aria-label",show?"Ocultar contraseña":"Mostrar contraseña")}
 else if(a==="authmode"){AMODE=v;rerender()}
 else if(a==="forgot")modal(`<h2 style="margin:0 0 6px">Recuperar contraseña</h2><p class="muted">Cuando el servidor esté activo enviaremos un enlace a tu correo. En esta versión de demostración no se envían correos: usa una cuenta de demostración o crea una cuenta nueva.</p><div class="row"><button class="btn gold" data-close>Entendido</button></div>`);
 else if(a==="logout"){setSession(null);toast("Sesión cerrada");go("inicio")}
 else if(a==="solfil"){SOLFIL=v;rerender()}
 else if(a==="soldet")solDetail(v);
 else if(a==="solsave"){const s=S.solicitudes.find(x=>x.id===v),n=$("#nst").value;
   if(n==="Finalizada"&&s.estado!=="Finalizada"&&s.srv==="Venta de oro"&&s.ref){const p=prod(s.ref);if(p){if(p.stock<(s.cant||1)){toast("Stock insuficiente de "+p.nombre+" para finalizar la venta.",true);return}p.stock-=(s.cant||1)}}
   s.estado=n;save();closeModal();toast(s.id+" → "+n);rerender()}
 else if(a==="cldet")clDetail(v);
 else if(a==="delprod"){if(SESSION.rol!=="administrador")return;const p=prod(v);if(!p)return;const n=S.solicitudes.filter(s=>s.ref===p.id&&s.estado!=="Finalizada"&&s.estado!=="Cancelada").length;
  modal(`<h2 style="margin:0 0 6px">Quitar producto</h2><p class="muted">¿Quitar <b>${esc(p.id+" · "+p.nombre)}</b> (${p.stock} en stock) del inventario? Esta acción no se puede deshacer.</p>${n?`<div class="callout"><b>Atención</b>Hay ${n} solicitud(es) activa(s) que usan este producto.</div>`:""}<div class="row" style="margin-top:14px"><button class="btn gold" data-act="delprodok" data-v="${p.id}">Sí, quitar</button><button class="btn" data-close>Cancelar</button></div>`)}
 else if(a==="delprodok"){if(SESSION.rol!=="administrador")return;const i=S.productos.findIndex(x=>x.id===v);if(i<0)return;const p=S.productos.splice(i,1)[0];save();closeModal();toast(p.id+" quitado del inventario");rerender()}
 else if(a==="stk"){const p=prod(v);p.stock=Math.max(0,p.stock+(+el.dataset.d));save();rerender()}
 else if(a==="prf"){PRF.k=v;rerender()}
 else if(a==="ptab"){PTAB=v;rerender()}
 else if(a==="marcar"){const code=($("#cod").value||"").trim().toUpperCase();if(!S.trab.some(t=>t.id===code)){toast("Código de trabajador no válido.",true);return}
   const hoy=S.asist.find(x=>x.tr===code&&x.fecha===today()&&!x.out);
   if(v==="in"){if(hoy){toast("Ya hay una entrada abierta hoy.",true);return}S.asist.push({tr:code,fecha:today(),in:nowT(),out:""});toast("Entrada registrada "+nowT())}
   else{if(!hoy){toast("No hay una entrada abierta para marcar salida.",true);return}hoy.out=nowT();toast("Salida registrada "+nowT())}
   save();rerender()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("tr.click"))e.target.click()});
route();
