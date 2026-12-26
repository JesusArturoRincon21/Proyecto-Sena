package com.yesidstreasure.api.web;

import com.yesidstreasure.api.model.*;
import com.yesidstreasure.api.repo.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

/** Contenido publico del sitio: no requiere iniciar sesion. */
@RestController
@RequestMapping("/api/public")
public class PublicController {

    // ── DTOs de lectura ───────────────────────────────────────────────────────
    public record ProductoDto(Long id, String codigo, String nombre, String categoria,
                              Integer quilates, BigDecimal pesoG, BigDecimal precio, Integer stock) {
        static ProductoDto de(Producto p) {
            return new ProductoDto(p.getId(), p.getCodigo(), p.getNombre(), p.getCategoria().getNombre(),
                    p.getQuilates(), p.getPesoG(), p.getPrecio(), p.getStock());
        }
    }
    public record ServicioDto(Integer id, String nombre, String descripcion, String precioRef) {}
    public record EtapaDto(Integer orden, String titulo, String descripcion) {}
    public record GaleriaDto(Long id, String tipo, String titulo, String detalle, String archivo) {}

    // ── DTOs de solicitud pública ─────────────────────────────────────────────
    public record SolicitudPublicaRequest(
        @NotBlank @Size(min = 5, max = 120) String nombre,
        @NotBlank @Size(min = 6, max = 12)  String documento,
        @NotBlank @Email                     String correo,
        @NotBlank                            String telefono,
        @NotNull  @Min(1)                    Integer servicioId,
        String observaciones,
        // Para venta de oro: id de producto y cantidad
        Long productoId,
        Integer cantidad
    ) {}

    public record SolicitudPublicaDto(String radicado, String estado, String servicio, String creadaEn) {}

    // ── Repositorios ──────────────────────────────────────────────────────────
    private final ProductoRepository productos;
    private final ServicioRepository servicios;
    private final EtapaProcesoRepository etapas;
    private final GaleriaRepository galeria;
    private final ClienteRepository clientes;
    private final SolicitudRepository solicitudes;
    private final SolicitudProductoRepository solicitudProductos;

    public PublicController(ProductoRepository productos, ServicioRepository servicios,
                            EtapaProcesoRepository etapas, GaleriaRepository galeria,
                            ClienteRepository clientes, SolicitudRepository solicitudes,
                            SolicitudProductoRepository solicitudProductos) {
        this.productos = productos;
        this.servicios = servicios;
        this.etapas = etapas;
        this.galeria = galeria;
        this.clientes = clientes;
        this.solicitudes = solicitudes;
        this.solicitudProductos = solicitudProductos;
    }

    // ── Catálogo ──────────────────────────────────────────────────────────────
    @GetMapping("/productos")
    public List<ProductoDto> listarProductos(@RequestParam(required = false) String categoria) {
        List<Producto> lista = (categoria == null || categoria.isBlank())
                ? productos.findByActivoTrueOrderByCodigo()
                : productos.findByActivoTrueAndCategoria_NombreIgnoreCaseOrderByCodigo(categoria.trim());
        return lista.stream().map(ProductoDto::de).toList();
    }

    @GetMapping("/servicios")
    public List<ServicioDto> listarServicios() {
        return servicios.findByActivoTrueOrderById().stream()
                .map(s -> new ServicioDto(s.getId(), s.getNombre(), s.getDescripcion(), s.getPrecioRef())).toList();
    }

    @GetMapping("/etapas")
    public List<EtapaDto> listarEtapas() {
        return etapas.findAllByOrderByOrdenAsc().stream()
                .map(e -> new EtapaDto(e.getOrden(), e.getTitulo(), e.getDescripcion())).toList();
    }

    @GetMapping("/galeria")
    public List<GaleriaDto> listarGaleria() {
        return galeria.findAllByOrderByOrdenAsc().stream()
                .map(g -> new GaleriaDto(g.getId(), g.getTipo().name(), g.getTitulo(), g.getDetalle(), g.getArchivo())).toList();
    }

    // ── Solicitudes públicas ──────────────────────────────────────────────────
    @PostMapping("/solicitudes")
    @Transactional
    public ResponseEntity<?> crearSolicitud(@Valid @RequestBody SolicitudPublicaRequest req) {
        Servicio srv = servicios.findById(req.servicioId())
                .orElseThrow(() -> new IllegalArgumentException("Servicio no encontrado."));

        // Buscar o crear cliente por documento
        Cliente cliente = clientes.findByDocumento(req.documento().trim()).orElseGet(() -> {
            Cliente c = new Cliente();
            c.setNombre(req.nombre().trim());
            c.setDocumento(req.documento().trim());
            c.setCorreo(req.correo().trim().toLowerCase());
            c.setTelefono(req.telefono().trim());
            return clientes.save(c);
        });

        // El radicado definitivo (SOL-NNN) se arma con el id, que es único.
        Solicitud sol = new Solicitud();
        sol.setRadicado("T" + (System.nanoTime() % 10_000_000_000L));
        sol.setCliente(cliente);
        sol.setServicio(srv);
        sol.setObservaciones(req.observaciones());
        solicitudes.save(sol);
        String radicado = "SOL-" + String.format("%03d", sol.getId());
        sol.setRadicado(radicado);
        solicitudes.save(sol);

        // Si viene producto, registrar el item
        if (req.productoId() != null) {
            Producto p = productos.findById(req.productoId())
                    .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado."));
            SolicitudProducto sp = new SolicitudProducto();
            sp.setSolicitud(sol);
            sp.setProducto(p);
            sp.setCantidad(req.cantidad() != null && req.cantidad() > 0 ? req.cantidad() : 1);
            solicitudProductos.save(sp);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(
                new SolicitudPublicaDto(radicado, "PENDIENTE", srv.getNombre(), sol.getCreadaEn().toString()));
    }

    @GetMapping("/solicitudes/{radicado}")
    public ResponseEntity<SolicitudPublicaDto> consultarSolicitud(@PathVariable String radicado) {
        return solicitudes.findByRadicado(radicado.toUpperCase())
                .map(s -> ResponseEntity.ok(new SolicitudPublicaDto(
                        s.getRadicado(), s.getEstado().name(),
                        s.getServicio().getNombre(), s.getCreadaEn().toString())))
                .orElseGet(() -> ResponseEntity.<SolicitudPublicaDto>status(HttpStatus.NOT_FOUND).build());
    }
}
