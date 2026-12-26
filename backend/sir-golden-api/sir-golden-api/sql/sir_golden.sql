-- =====================================================================
-- sir_golden · Yesid's Treasure (Oro Familiar) · MySQL 8
-- Núcleo de la primera versión: público, solicitudes, clientes,
-- inventario, compras y refinación, login por roles.
-- (Operación: personal, pagos, producción y presupuesto quedan para v2.)
-- =====================================================================
DROP DATABASE IF EXISTS sir_golden;
CREATE DATABASE sir_golden CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE sir_golden;

-- ---------- Seguridad ----------
CREATE TABLE roles (
  id      TINYINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  nombre  VARCHAR(20) NOT NULL UNIQUE      -- CLIENTE, VENDEDOR, TRABAJADOR, ADMINISTRADOR
) ENGINE=InnoDB;

CREATE TABLE usuarios (
  id             INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  rol_id         TINYINT UNSIGNED NOT NULL,
  nombre         VARCHAR(120) NOT NULL,
  correo         VARCHAR(150) NOT NULL UNIQUE,
  password_hash  VARCHAR(100) NOT NULL,    -- BCrypt; nunca la contraseña en claro
  activo         BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_usuarios_rol FOREIGN KEY (rol_id) REFERENCES roles(id)
) ENGINE=InnoDB;

-- ---------- Clientes ----------
CREATE TABLE clientes (
  id          INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  usuario_id  INT UNSIGNED NULL UNIQUE,    -- si el cliente tiene cuenta
  nombre      VARCHAR(120) NOT NULL,
  documento   VARCHAR(12)  NOT NULL UNIQUE,
  correo      VARCHAR(150) NOT NULL,
  telefono    VARCHAR(10)  NOT NULL,
  creado_en   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_clientes_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Catálogo ----------
CREATE TABLE servicios (
  id          TINYINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  nombre      VARCHAR(60)  NOT NULL UNIQUE,
  descripcion VARCHAR(300) NOT NULL,
  precio_ref  VARCHAR(80)  NULL,
  activo      BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE categorias (
  id      TINYINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  nombre  VARCHAR(40) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE productos (
  id           INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  codigo       VARCHAR(10)  NOT NULL UNIQUE,
  nombre       VARCHAR(80)  NOT NULL,
  categoria_id TINYINT UNSIGNED NOT NULL,
  quilates     TINYINT UNSIGNED NOT NULL,
  peso_g       DECIMAL(10,2) NOT NULL,
  precio       DECIMAL(14,2) NOT NULL,
  stock        INT UNSIGNED NOT NULL DEFAULT 0,
  activo       BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT ck_prod_quilates CHECK (quilates BETWEEN 10 AND 24),
  CONSTRAINT ck_prod_precio   CHECK (precio > 0),
  CONSTRAINT fk_prod_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id)
) ENGINE=InnoDB;

-- Precio de referencia por gramo y quilataje (para calcular el valor de una compra)
CREATE TABLE precios_oro (
  id            INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  quilates      TINYINT UNSIGNED NOT NULL,
  precio_gramo  DECIMAL(14,2) NOT NULL,
  vigente_desde DATE NOT NULL,
  UNIQUE KEY uq_precio_quilates_fecha (quilates, vigente_desde),
  CONSTRAINT ck_precio_gramo CHECK (precio_gramo > 0)
) ENGINE=InnoDB;

-- ---------- Solicitudes ----------
CREATE TABLE solicitudes (
  id             INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  radicado       VARCHAR(12) NOT NULL UNIQUE,        -- SOL-042
  cliente_id     INT UNSIGNED NOT NULL,
  servicio_id    TINYINT UNSIGNED NOT NULL,
  estado         ENUM('PENDIENTE','EN_PROCESO','FINALIZADA') NOT NULL DEFAULT 'PENDIENTE',
  observaciones  VARCHAR(500) NULL,
  atendida_por   INT UNSIGNED NULL,                  -- usuario (vendedor)
  creada_en      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sol_cliente  FOREIGN KEY (cliente_id)   REFERENCES clientes(id),
  CONSTRAINT fk_sol_servicio FOREIGN KEY (servicio_id)  REFERENCES servicios(id),
  CONSTRAINT fk_sol_atiende  FOREIGN KEY (atendida_por) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX ix_sol_estado (estado),
  INDEX ix_sol_cliente (cliente_id)
) ENGINE=InnoDB;

-- RF-09: una solicitud puede incluir varios productos
CREATE TABLE solicitud_productos (
  solicitud_id INT UNSIGNED NOT NULL,
  producto_id  INT UNSIGNED NOT NULL,
  cantidad     INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (solicitud_id, producto_id),
  CONSTRAINT ck_sp_cantidad CHECK (cantidad >= 1),
  CONSTRAINT fk_sp_solicitud FOREIGN KEY (solicitud_id) REFERENCES solicitudes(id) ON DELETE CASCADE,
  CONSTRAINT fk_sp_producto  FOREIGN KEY (producto_id)  REFERENCES productos(id)
) ENGINE=InnoDB;

CREATE TABLE historial_estados (
  id              BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  solicitud_id    INT UNSIGNED NOT NULL,
  estado_anterior ENUM('PENDIENTE','EN_PROCESO','FINALIZADA') NULL,
  estado_nuevo    ENUM('PENDIENTE','EN_PROCESO','FINALIZADA') NOT NULL,
  usuario_id      INT UNSIGNED NULL,
  cambiado_en     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_he_solicitud FOREIGN KEY (solicitud_id) REFERENCES solicitudes(id) ON DELETE CASCADE,
  CONSTRAINT fk_he_usuario   FOREIGN KEY (usuario_id)   REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Compras y refinación ----------
CREATE TABLE compras_oro (
  id              INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  codigo          VARCHAR(10) NOT NULL UNIQUE,       -- CO-014
  solicitud_id    INT UNSIGNED NOT NULL UNIQUE,      -- una compra por solicitud
  peso_bruto_g    DECIMAL(10,2) NOT NULL,
  quilates        TINYINT UNSIGNED NOT NULL,
  pureza_pct      DECIMAL(5,2)  NOT NULL,
  oro_fino_teorico_g DECIMAL(12,4) AS (peso_bruto_g * pureza_pct / 100) STORED,
  valor_acordado  DECIMAL(14,2) NOT NULL,
  fecha           DATE NOT NULL,
  CONSTRAINT ck_co_peso    CHECK (peso_bruto_g > 0),
  CONSTRAINT ck_co_pureza  CHECK (pureza_pct > 0 AND pureza_pct <= 100),
  CONSTRAINT ck_co_quil    CHECK (quilates BETWEEN 10 AND 24),
  CONSTRAINT fk_co_solicitud FOREIGN KEY (solicitud_id) REFERENCES solicitudes(id)
) ENGINE=InnoDB;

CREATE TABLE refinaciones (
  id                INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  compra_id         INT UNSIGNED NOT NULL UNIQUE,    -- una refinación por compra
  oro_recuperado_g  DECIMAL(10,2) NOT NULL,
  pureza_final_pct  DECIMAL(5,2)  NOT NULL,
  oro_fino_g        DECIMAL(12,4) AS (oro_recuperado_g * pureza_final_pct / 100) STORED,
  fecha_proceso     DATE NOT NULL,
  CONSTRAINT ck_ref_rec    CHECK (oro_recuperado_g > 0),
  CONSTRAINT ck_ref_pureza CHECK (pureza_final_pct > 0 AND pureza_final_pct <= 100),
  CONSTRAINT fk_ref_compra FOREIGN KEY (compra_id) REFERENCES compras_oro(id)
) ENGINE=InnoDB;

-- ---------- Contenido público ----------
CREATE TABLE etapas_proceso (
  id          TINYINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  orden       TINYINT UNSIGNED NOT NULL UNIQUE,
  titulo      VARCHAR(80)  NOT NULL,
  descripcion VARCHAR(400) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE galeria (
  id       INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  tipo     ENUM('FOTO','VIDEO') NOT NULL,
  titulo   VARCHAR(80)  NOT NULL,
  detalle  VARCHAR(120) NULL,
  archivo  VARCHAR(150) NOT NULL,                    -- ruta relativa del archivo
  orden    TINYINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- =====================================================================
-- DATOS DE EJEMPLO (los mismos del prototipo)
-- =====================================================================
INSERT INTO roles (nombre) VALUES ('CLIENTE'),('VENDEDOR'),('TRABAJADOR'),('ADMINISTRADOR');

-- password_hash: marcador. El backend (DataInitializer) los reemplaza por BCrypt.
INSERT INTO usuarios (rol_id,nombre,correo,password_hash) VALUES
 (1,'Laura Gómez','cliente@ejemplo.com','CAMBIAR_POR_HASH_BCRYPT'),
 (2,'Diana Castro','vendedor@ejemplo.com','CAMBIAR_POR_HASH_BCRYPT'),
 (3,'Carlos Duarte','trabajador@ejemplo.com','CAMBIAR_POR_HASH_BCRYPT'),
 (4,'Administración','admin@ejemplo.com','CAMBIAR_POR_HASH_BCRYPT');

INSERT INTO clientes (usuario_id,nombre,documento,correo,telefono) VALUES
 (1,   'Laura Gómez Martínez','1098765432','laura.gomez@ejemplo.com','3105550198'),
 (NULL,'Andrés Pérez Rojas',  '1002456789','andres.perez@ejemplo.com','3115550142'),
 (NULL,'Camila Torres Díaz',  '1003567890','camila.torres@ejemplo.com','3125550177');

INSERT INTO servicios (nombre,descripcion,precio_ref) VALUES
 ('Compra de oro','Valoración técnica de peso, quilates y pureza. Oferta sujeta a ensayo y aceptación.','Sin costo de valoración'),
 ('Refinación','Procesamiento de material aurífero y registro de gramos recuperados y pureza final.','Desde $180.000 COP por lote'),
 ('Venta de oro','Consulta de lingotes, oro en polvo y barras, con existencias y precios, antes de solicitar tu compra.','Según producto seleccionado');

INSERT INTO categorias (nombre) VALUES ('Lingotes'),('Oro en polvo'),('Barras');

INSERT INTO productos (codigo,nombre,categoria_id,quilates,peso_g,precio,stock) VALUES
 ('PR-001','Lingote 5 g',1,24,5,2150000,8),
 ('PR-002','Lingote 10 g',1,24,10,4200000,5),
 ('PR-003','Lingote 20 g',1,24,20,8300000,12),
 ('PR-004','Lingote 50 g',1,24,50,20500000,6),
 ('PR-005','Oro en polvo 10 g',2,22,10,3850000,10),
 ('PR-006','Barra 100 g',3,24,100,41000000,3);

-- Precio de ejemplo por gramo (referencia: 24k ≈ 420.000 COP/g, proporcional a la pureza)
INSERT INTO precios_oro (quilates,precio_gramo,vigente_desde) VALUES
 (10,175000,'2026-11-01'),(14,245000,'2026-11-01'),(18,315000,'2026-11-01'),
 (20,350000,'2026-11-01'),(22,385000,'2026-11-01'),(24,420000,'2026-11-01');

INSERT INTO solicitudes (radicado,cliente_id,servicio_id,estado,observaciones,creada_en) VALUES
 ('SOL-038',3,1,'PENDIENTE','Material traído en persona','2026-11-15 10:00:00'),
 ('SOL-039',3,2,'EN_PROCESO',NULL,'2026-11-16 09:30:00'),
 ('SOL-040',2,1,'FINALIZADA',NULL,'2026-11-17 11:15:00'),
 ('SOL-041',1,3,'PENDIENTE','1 unidad','2026-11-18 08:45:00'),
 ('SOL-042',1,3,'PENDIENTE','2 unidades','2026-11-18 09:10:00');

INSERT INTO solicitud_productos (solicitud_id,producto_id,cantidad) VALUES
 (4,3,1),   -- SOL-041 -> Lingote 20 g
 (5,1,2);   -- SOL-042 -> Lingote 5 g x2

INSERT INTO compras_oro (codigo,solicitud_id,peso_bruto_g,quilates,pureza_pct,valor_acordado,fecha) VALUES
 ('CO-014',3,20.00,18,75.00,6000000,'2026-11-17');

INSERT INTO refinaciones (compra_id,oro_recuperado_g,pureza_final_pct,fecha_proceso) VALUES
 (1,14.80,99.90,'2026-11-18');

INSERT INTO etapas_proceso (orden,titulo,descripcion) VALUES
 (1,'Búsqueda del yacimiento','Se buscan indicios de mineral en el sector y se hace un escaneo del terreno para decidir dónde trabajar.'),
 (2,'Perforación y excavación','En montaña se perfora entre 15 y 20 metros. El avance se asegura con tablones de madera para proteger a los trabajadores.'),
 (3,'Extracción del material','Se arranca la roca respetando tiempos de espera de seguridad. Luego los trabajadores recogen el material y revisan si hay rastros de oro y plata.'),
 (4,'Transporte y trituración inicial','La roca sube por polea y vagoneta, se tritura en trozos más pequeños y se lleva en volqueta a la planta: de 4 a 5 toneladas por viaje.'),
 (5,'Molienda en el molino de bolas','El material se carga con pala al molino, llamado trompo, que gira con bolas de hierro. Se vigila el sonido: muy lleno se desborda y muy vacío se oyen las bolas.'),
 (6,'Concentración con tapetes y mecedoras','El oro es pesado y queda en los tapetes: eso es el concentrado. Los tapetes se lavan y se cambian según el horario. Luego pasa por dos mecedoras que separan lo más pesado.'),
 (7,'Bateo y análisis del concentrado','El concentrado se bate y se revisa para saber cuánto oro está dando la mina. Lo que no se aprovecha va a tanques de tratamiento (1 a 2 semanas).'),
 (8,'Recuperación y lavado','Si la mina da bien, el concentrado se procesa en barriles pequeños durante 1 a 1,5 horas; después se lava y se guardan los residuos para reprocesarlos.'),
 (9,'Fundición, pesaje y refinación','Se funde y se refina el oro. Según el lote salen desde unos 10 g hasta más de 100 g. A veces sale plata asociada, que también se comercializa.');

INSERT INTO galeria (tipo,titulo,detalle,archivo,orden) VALUES
 ('FOTO','Excavación del yacimiento','Campo','img/galeria-1.jpg',1),
 ('FOTO','Molino de bolas (trompo)','Planta','img/galeria-2.jpg',2),
 ('FOTO','Canaletas con tapetes','Planta','img/galeria-3.jpg',3),
 ('FOTO','Bateo del concentrado','Planta','img/galeria-4.jpg',4),
 ('FOTO','Mecedora','Planta','img/galeria-5.jpg',5),
 ('FOTO','Vista general de la planta','Planta','img/galeria-6.jpg',6),
 ('VIDEO','Recorrido por la planta','1:48','video/recorrido-planta.mp4',7),
 ('VIDEO','Excavación del yacimiento','0:18','video/excavacion.mp4',8),
 ('VIDEO','Mesa de concentración','0:32','video/mesa-concentracion.mp4',9);

-- ---------- Verificación rápida ----------
-- SELECT c.codigo, c.oro_fino_teorico_g, r.oro_fino_g,
--        ROUND(r.oro_fino_g / c.oro_fino_teorico_g * 100, 2) AS recuperacion_pct
--   FROM compras_oro c JOIN refinaciones r ON r.compra_id = c.id;   -- 15.0000 · 14.7852 · 98.57
