/* ============ rutas ============ */
const ALL=null;
const ROUTES={
 inicio:{t:"Yesid's Treasure · Plataforma de oro",rf:"Información general de Oro Familiar",ic:"home",n:"Inicio",g:"Público",r:ALL},
 oro:{t:"El oro: proceso y quilates",rf:"Del material aurífero al oro refinado",ic:"flow",n:"Proceso y quilates",g:"Público",r:ALL},
 catalogo:{t:"Catálogo",rf:"Productos de oro disponibles",ic:"box",n:"Productos de oro",g:"Público",r:ALL},
 servicios:{t:"Servicios",rf:"Servicios de Oro Familiar",ic:"tool",n:"Servicios",g:"Público",r:ALL},
 galeria:{t:"Galería",rf:"Nuestro entorno y procesos",ic:"img",n:"Galería",g:"Público",r:ALL},
 redes:{t:"Redes sociales",rf:"Síguenos y escríbenos",ic:"share",n:"Redes sociales",g:"Público",r:ALL},
 solicitar:{t:"Solicitar servicio",rf:"Compra, venta o refinación de oro",ic:"mail",n:"Solicitar / Contacto",g:"Público",r:ALL},
 login:{t:"Iniciar sesión",rf:"Ingresa o crea tu cuenta de cliente",ic:"lock",n:"Iniciar sesión",g:"Cuenta",r:"anon"},
 cuenta:{t:"Mis solicitudes",rf:"Consulta el estado de tus solicitudes",ic:"file",n:"Mis solicitudes",g:"Mi espacio",r:["cliente"]},
 perfil:{t:"Mi perfil",rf:"Tus datos de cliente registrado",ic:"user",n:"Mi perfil",g:"Mi espacio",r:["cliente"]},
 resumen:{t:"Resumen",rf:"Vista general de la operación",ic:"chart",n:"Resumen",g:"Gestión",r:["vendedor","administrador","trabajador"]},
 solicitudes:{t:"Solicitudes",rf:"Consulta y seguimiento por estado",ic:"file",n:"Solicitudes",g:"Gestión",r:["vendedor","administrador"]},
 clientes:{t:"Clientes",rf:"Directorio de clientes",ic:"users",n:"Clientes",g:"Gestión",r:["vendedor","administrador"]},
 inventario:{t:"Inventario",rf:"Existencias y productos",ic:"layers",n:"Inventario",g:"Gestión",r:["vendedor","administrador"]},
 compras:{t:"Compras y refinación",rf:"Compras de oro y resultados de refinación",ic:"flow",n:"Compras y refinación",g:"Gestión",r:["vendedor","administrador"]},
 produccion:{t:"Producción de oro",rf:"Registro y consulta de producción",ic:"layers",n:"Producción",g:"Operación",r:["trabajador","administrador"]},
 jornada:{t:"Mi jornada",rf:"Horario y asistencia",ic:"clock",n:"Mi jornada",g:"Operación",r:["trabajador"]},
 personal:{t:"Personal",rf:"Trabajadores, horarios y pagos",ic:"users",n:"Personal",g:"Operación",r:["administrador"]},
 presupuesto:{t:"Presupuesto y novedades",rf:"Gastos y novedades operativas",ic:"brief",n:"Presupuesto",g:"Operación",r:["administrador"]}
};
function allowed(r){const R_=ROUTES[r].r;if(R_===ALL)return true;if(R_==="anon")return!SESSION;return!!SESSION&&R_.includes(SESSION.rol)}
function nav(){
 let h=`<div class="brand"><img src="img/logo.png" alt="Logo de Yesid's Treasure"><b>Yesid's Treasure</b></div><p class="tagline">Plataforma de oro · SENA 2026</p>`,g="";
 for(const[k,r]of Object.entries(ROUTES)){
  if(!allowed(k)&&!(k==="login"&&!SESSION))continue;
  if(r.g!==g){g=r.g;h+=`<div class="grp">${g}</div>`}
  h+=`<a class="nav ${CUR===k?"on":""}" href="#/${k}" ${CUR===k?'aria-current="page"':""}>${ico(r.ic)}<span>${r.n}</span></a>`}
 if(SESSION)h+=`<button class="nav" data-act="logout">${ico("out")}<span>Cerrar sesión</span></button>`;
 h+=`<div class="sfoot">Yesid's Treasure · Oro Familiar<br><b>Datos de ejemplo</b></div>`;
 $("#side").innerHTML=h}
function userChip(){$("#user").innerHTML=SESSION?(SESSION.rol==="cliente"?`<a class="chip" href="#/perfil" title="Ver mi perfil">${ico("user")}${esc(SESSION.nombre)} · Cliente registrado ✓</a>`:`<span class="chip">${ico("user")}${esc(ROLE_LABEL[SESSION.rol])}${SESSION.nombre==="Administración"?"":" · "+esc(SESSION.nombre)}</span>`):CUR==="login"?"":`<a class="chip" href="#/login">${ico("lock")}Iniciar sesión</a>`}
let CUR="inicio";
function route(){
 let r=(location.hash.replace(/^#\/?/,"").split("?")[0])||"inicio";
 if(!ROUTES[r]){r="inicio";history.replaceState(null,"","#/inicio")}
 if(!allowed(r)){
  if(r==="login"&&SESSION){r=defaultHome()}
  else{ if(!SESSION){PENDING=r;r="login";toast("Acceso restringido: inicia sesión con un rol autorizado.",true)} else{toast("Tu rol no tiene acceso a esa sección.",true);r=defaultHome()}}
  history.replaceState(null,"","#/"+r)}
 CUR=r;if(r!=="login")AMODE="login";const d=ROUTES[r];
 $("#ttl").textContent=d.t;$("#rf").textContent=d.rf;document.title=d.t+" · Yesid's Treasure";
 nav();userChip();$("#side").classList.remove("open");
 $("#app").innerHTML=VIEWS[r]();AFTER[r]&&AFTER[r]();
 scrollTo(0,0)}
let PENDING=null;
function defaultHome(){return{cliente:"cuenta",vendedor:"solicitudes",trabajador:"jornada",administrador:"resumen"}[SESSION.rol]}
addEventListener("hashchange",route);
$("#menu").onclick=()=>$("#side").classList.toggle("open");
function go(r){if(location.hash==="#/"+r)route();else location.hash="#/"+r}
function rerender(){const y=scrollY;$("#app").innerHTML=VIEWS[CUR]();AFTER[CUR]&&AFTER[CUR]();scrollTo(0,y)}
