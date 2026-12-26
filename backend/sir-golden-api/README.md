# sir-golden-api

API en Java (Spring Boot 3, Java 17+) de **Yesid's Treasure**. Incluye la conexión a MySQL, el login y el registro con JWT por roles, los endpoints públicos (catálogo, servicios, etapas, galería y solicitudes), la gestión de solicitudes, clientes, compras y refinaciones, y la administración de personal, pagos y presupuesto.

## 1. Crear la base de datos
Con MySQL 8 en marcha, desde la carpeta del proyecto:
```bash
mysql -u root -p < sql/sir_golden.sql
mysql -u root -p < sql/sir_golden_v2.sql
```
El segundo script (personal y pagos) se ejecuta **después** del primero.
(También puedes abrir `sql/sir_golden.sql` en MySQL Workbench y ejecutarlo.)

## 2. Configurar la conexión
Edita `src/main/resources/application.properties` o define variables de entorno:
- `DB_USER` (por defecto `root`)
- `DB_PASSWORD`
- `JWT_SECRET` (mínimo 32 caracteres; solo es obligatorio cambiarlo al publicar)

## 3. Ejecutar
- **NetBeans:** `File → Open Project`, elige esta carpeta; clic derecho → *Run* (usa JDK 17 o superior).
- **Terminal:** `mvn spring-boot:run`

El servidor queda en http://localhost:8080

## 4. Probar
```bash
curl http://localhost:8080/api/public/productos
curl http://localhost:8080/api/public/etapas

curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"vendedor@ejemplo.com","password":"Oro12345"}'

# con el token recibido:
curl http://localhost:8080/api/auth/me -H "Authorization: Bearer EL_TOKEN"
```
Usuarios de ejemplo (clave `Oro12345`): `cliente@`, `vendedor@`, `trabajador@` y `admin@ejemplo.com`.

## Roles y rutas
| Ruta | Acceso |
|---|---|
| `/api/public/**`, `/api/auth/login` | Público |
| `/api/gestion/**` | Vendedor y Administrador |
| `/api/admin/**` | Administrador |
| Resto de `/api/**` | Cualquier usuario con sesión |

## Endpoints
| Método y ruta | Acceso | Descripción |
|---|---|---|
| `GET /api/public/productos`, `/servicios`, `/etapas`, `/galeria` | Público | Contenido del sitio |
| `POST /api/public/solicitudes` | Público | Crea una solicitud y devuelve el radicado |
| `GET /api/public/solicitudes/{radicado}` | Público | Consulta el estado por radicado |
| `POST /api/auth/login`, `/api/auth/registro` | Público | Inicio de sesión y registro de cliente |
| `GET /api/auth/me`, `/api/auth/mis-solicitudes` | Sesión | Datos del usuario y sus solicitudes |
| `GET /api/gestion/solicitudes`, `PATCH /api/gestion/solicitudes/{id}/estado` | Vendedor, Admin | Listar y cambiar estado (PENDIENTE → EN_PROCESO → FINALIZADA) |
| `GET /api/gestion/clientes`, `GET/POST /api/gestion/compras`, `POST /api/gestion/refinaciones` | Vendedor, Admin | Clientes, compras y refinaciones |
| `/api/admin/personal`, `/api/admin/pagos`, `GET /api/admin/presupuesto` | Admin | Personal, pagos y presupuesto |

## Antes de publicar
- Poner `app.dev-passwords=false` y definir `JWT_SECRET` (mínimo 32 caracteres).
- Alojar la API en un servidor con HTTPS y agregar el dominio del frontend en `app.cors-origins`.

## Pendiente
Productos (agregar, ajustar stock, quitar), perfil del cliente (editar, contraseña, cancelar solicitud, eliminar cuenta), producción, asistencia, gastos y novedades, y conectar el frontend.
