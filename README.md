# Yesid's Treasure

Plataforma web para la compra, venta y refinación de oro del negocio familiar **Oro Familiar**. Proyecto final del programa **Análisis y Desarrollo de Software (ADSO)** del SENA.

## 🔗 Enlaces

- 🌐 **Plataforma en vivo:** https://jesusarturorincon21.github.io/Proyecto-Sena/app/?v=20261208
- 🏠 **Portada del proyecto:** https://jesusarturorincon21.github.io/Proyecto-Sena/
- 📊 **Presentación (pitch):** https://jesusarturorincon21.github.io/Proyecto-Sena/presentacion/Yesids_Treasure_Pitch.pdf

## ✨ Funcionalidades

- **Área pública:** inicio, proceso real de obtención del oro en 9 pasos y quilates (con calculadora de oro fino), productos de oro, servicios, galería con fotos y videos reales de la planta, y solicitud con número de radicado.
- **Panel de gestión por roles** (Cliente, Vendedor, Trabajador y Administrador): solicitudes por estado, clientes, inventario y compras con refinación.
- **Operación:** producción, jornada del trabajador, personal, pagos y presupuesto.
- Formularios con validación y diseño adaptable a celular.

> Estado actual: **prototipo funcional en el navegador** con datos de ejemplo guardados en `localStorage`. El inicio de sesión es de demostración.

## 🛠️ Tecnologías

- **Frontend (actual):** HTML5, CSS3 y JavaScript, sin frameworks.
- **Backend (en desarrollo):** Java con API REST.
- **Base de datos (prevista):** MySQL, esquema `sir_golden`.
- Publicación: GitHub Pages.

## 📁 Estructura del repositorio

```
docs/
├── index.html          # Portada
├── app/                # Plataforma interactiva
│   ├── index.html      # Plataforma en un solo archivo (fotos y videos incluidos)
│   ├── modular.html    # Misma plataforma con el código separado
│   ├── css/
│   ├── js/
│   ├── img/
│   └── video/          # Videos del proceso
└── presentacion/       # Pitch en PDF y PowerPoint
```

## 💻 Ejecutar en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/JesusArturoRincon21/Proyecto-Sena.git
   ```
2. Abre `docs/app/index.html` en tu navegador. No requiere instalar nada.

Cuentas de demostración (cualquier contraseña de 8 o más caracteres): `cliente@ejemplo.com`, `vendedor@ejemplo.com`, `trabajador@ejemplo.com` y `admin@ejemplo.com`.

## 👥 Autor

- Jesús Arturo Rincon Villamizar — Aprendiz ADSO, SENA

## 📄 Licencia

Proyecto académico, todos los derechos reservados.
