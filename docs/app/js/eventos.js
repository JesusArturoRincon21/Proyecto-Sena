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
 else if(a==="del"){const k=el.dataset.k,d=DEL[k],it=d&&d.get(v);if(!it||!canDel(k,it))return;const inf=d.info?d.info(it):"";
  modal(`<h2 style="margin:0 0 6px">¿Seguro que quieres quitar este ${d.t}?</h2><p style="margin:0 0 10px"><b>${esc(d.nm(it))}</b></p>${inf?`<div class="callout" style="margin-bottom:10px"><b>Ten en cuenta</b><span class="small">${esc(inf)}</span></div>`:""}<p class="muted small">Esta acción no se puede deshacer.</p><div class="row" style="margin-top:12px"><button class="btn danger" data-act="delok" data-k="${k}" data-v="${esc(v)}">Sí, quitar</button><button class="btn" data-close>Cancelar</button></div>`)}
 else if(a==="delok"){const k=el.dataset.k,d=DEL[k],it=d&&d.get(v);if(!it||!canDel(k,it))return;const nm=d.nm(it);d.rm(it);save();closeModal();toast(nm+" quitado");rerender()}
 else if(a==="delcuenta"){modal(`<h2 style="margin:0 0 6px">¿Seguro que quieres eliminar tu cuenta?</h2><p class="muted">Se elimina tu acceso a la plataforma. Tus solicitudes se conservan en Oro Familiar. Esta acción no se puede deshacer.</p><div class="row" style="margin-top:12px"><button class="btn danger" data-act="delcuentaok">Sí, eliminar mi cuenta</button><button class="btn" data-close>Cancelar</button></div>`)}
 else if(a==="delcuentaok"){if(!SESSION||SESSION.rol!=="cliente")return;S.cuentas=S.cuentas.filter(c=>c.cl!==SESSION.cl);save();closeModal();setSession(null);toast("Tu cuenta fue eliminada");go("inicio")}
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
