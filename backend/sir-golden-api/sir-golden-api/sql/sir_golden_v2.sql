-- =====================================================================
-- sir_golden_v2 · Tablas de administración (personal y pagos)
-- Ejecutar DESPUÉS de sir_golden.sql
-- =====================================================================
USE sir_golden;

CREATE TABLE IF NOT EXISTS pagos (
  id          INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  usuario_id  INT UNSIGNED NULL,
  concepto    VARCHAR(80)   NOT NULL,
  valor       DECIMAL(14,2) NOT NULL,
  fecha       DATE NOT NULL,
  CONSTRAINT fk_pagos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Datos de ejemplo
INSERT INTO pagos (usuario_id, concepto, valor, fecha) VALUES
 (3, 'Sueldo base',   1450000, '2026-11-15'),
 (2, 'Sueldo base',   1450000, '2026-10-31'),
 (3, 'Bono pureza oro', 350000, '2026-11-17');
