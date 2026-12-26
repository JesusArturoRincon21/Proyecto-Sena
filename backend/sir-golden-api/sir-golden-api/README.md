# sir-golden-api

API en Java (Spring Boot 3, Java 17+) de **Yesid's Treasure**. Esta primera parte incluye la conexión a MySQL, el login con JWT por roles y los endpoints públicos (productos, servicios, etapas del proceso y galería).

## 1. Crear la base de datos
Con MySQL 8 en marcha, desde la carpeta del proyecto:
```bash
mysql -u root -p < sql/sir_golden.sql
```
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

## Siguiente
Solicitudes y clientes → compras y refinación (con transacciones) → conectar el frontend.
