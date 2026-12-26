package com.yesidstreasure.api.web;

import com.yesidstreasure.api.model.*;
import com.yesidstreasure.api.repo.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Rutas para VENDEDOR y ADMINISTRADOR.
 * Solicitudes, clientes, compras de oro y refinación.
 */
@RestController
@RequestMapping("/api/gestion")
public class GestionController {

    // ── DTOs ──────────────────────────────────────────────────────────────────
    public record SolicitudDto(
        Long id, String radicado, String cliente, Long clienteId,
        String servicio, Integer servicioId,
        String estado, String observaciones, String creadaEn,
        List<ItemDto> productos
    ) {}
    public record ItemDto(Long productoId, String nombre, Integer cantidad) {}

    public record ClienteDto(
        Long id, String nombre, String documento, String correo, String telefono,
        boolean tieneUsuario
    ) {}

    public record CompraDto(
        Long id, String codigo, String radicadoSolicitud, String cliente,
        BigDecimal pesoBrutoG, Integer quilates, BigDecimal purezaPct,
        BigDecimal valorAcordado, String fecha, RefinacionDto refinacion
    ) {}
    public record RefinacionDto(
        Long id, BigDecimal oroRecuperadoG, BigDecimal purezaFinalPct, String fechaProceso
    ) {}

    public record CambioEstadoRequest(@NotNull Solicitud.Estado estado) {}

    public record CompraRequest(
        @NotNull Long solicitudId,
        @NotNull @DecimalMin("0.01") BigDecimal pesoBrutoG,
        @NotNull @Min(10) @Max(24)   Integer quilates,
        @NotNull @DecimalMin("0.01") @DecimalMax("100") BigDecimal purezaPct,
        @NotNull @DecimalMin("0.01") BigDecimal valorAcordado,
        @NotNull LocalDate fecha
    ) {}

    public record RefinacionRequest(
        @NotNull Long compraId,
        @NotNull @DecimalMin("0.01") BigDecimal oroRecuperadoG,
        @NotNull @DecimalMin("0.01") @DecimalMax("100") BigDecimal purezaFinalPct,
        @NotNull LocalDate fechaProceso
    ) {}

    // ── Repositorios ──────────────────────────────────────────────────────────
    private final SolicitudRepository solicitudes;
    private final SolicitudProductoRepository solicitudProductos;
    private final ClienteRepository clientes;
    private final UsuarioRepository usuarios;
    private final HistorialEstadoRepository historial;
    private final CompraOroRepository compras;
    private final RefinacionRepository refinaciones;

    public GestionController(SolicitudRepository solicitudes,
                             SolicitudProductoRepository solicitudProductos,
                             ClienteRepository clientes,
                             UsuarioRepository usuarios,
                             HistorialEstadoRepository historial,
                             CompraOroRepository compras,
                             RefinacionRepository refinaciones) {
        this.solicitudes = solicitudes;
        this.solicitudProductos = solicitudProductos;
        this.clientes = clientes;
        this.usuarios = usuarios;
        this.historial = historial;
        this.compras = compras;
        this.refinaciones = refinaciones;
    }

    // ── Solicitudes ───────────────────────────────────────────────────────────
    @GetMapping("/solicitudes")
    public List<SolicitudDto> listarSolicitudes(@RequestParam(required = false) String estado) {
        List<Solicitud> lista = (estado == null || estado.isBlank())
                ? solicitudes.findAllByOrderByCreadaEnDesc()
                : solicitudes.findByEstadoOrderByCreadaEnDesc(Solicitud.Estado.valueOf(estado.toUpperCase()));
        return lista.stream().map(this::toDto).toList();
    }

    @PatchMapping("/solicitudes/{id}/estado")
    @Transactional
    public ResponseEntity<?> cambiarEstado(@PathVariable Long id,
                                           @Valid @RequestBody CambioEstadoRequest req,
                                           Authentication auth) {
        Solicitud sol = solicitudes.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Solicitud no encontrada."));

        Solicitud.Estado anterior = sol.getEstado();
        if (anterior == req.estado()) {
            throw new IllegalStateException("La solicitud ya está en estado " + anterior + ".");
        }
        if (anterior == Solicitud.Estado.FINALIZADA) {
            throw new IllegalStateException("Una solicitud finalizada no puede cambiar de estado.");
        }
        if (anterior == Solicitud.Estado.PENDIENTE && req.estado() == Solicitud.Estado.FINALIZADA) {
            throw new IllegalStateException("Antes de finalizar, la solicitud debe pasar a EN_PROCESO.");
        }
        sol.setEstado(req.estado());
        solicitudes.save(sol);

        // Registrar en historial
        HistorialEstado h = new HistorialEstado();
        h.setSolicitud(sol);
        h.setEstadoAnterior(anterior);
        h.setEstadoNuevo(req.estado());
        usuarios.findByCorreoIgnoreCase(auth.getName()).ifPresent(h::setUsuario);
        historial.save(h);

        return ResponseEntity.ok(Map.of("radicado", sol.getRadicado(), "estado", req.estado().name()));
    }

    // ── Clientes ──────────────────────────────────────────────────────────────
    @GetMapping("/clientes")
    public List<ClienteDto> listarClientes() {
        return clientes.findAll().stream()
                .map(c -> new ClienteDto(c.getId(), c.getNombre(), c.getDocumento(),
                        c.getCorreo(), c.getTelefono(), c.getUsuario() != null))
                .toList();
    }

    // ── Compras ───────────────────────────────────────────────────────────────
    @GetMapping("/compras")
    public List<CompraDto> listarCompras() {
        return compras.findAllByOrderByFechaDesc().stream().map(this::toCompraDto).toList();
    }

    @PostMapping("/compras")
    @Transactional
    public ResponseEntity<CompraDto> registrarCompra(@Valid @RequestBody CompraRequest req) {
        Solicitud sol = solicitudes.findById(req.solicitudId())
                .orElseThrow(() -> new IllegalArgumentException("Solicitud no encontrada."));
        if (compras.existsBySolicitud_Id(sol.getId())) {
            throw new IllegalStateException("Esa solicitud ya tiene una compra registrada.");
        }

        if (sol.getEstado() == Solicitud.Estado.FINALIZADA) {
            throw new IllegalStateException("La solicitud ya está finalizada.");
        }
        CompraOro c = new CompraOro();
        c.setCodigo("T" + (System.nanoTime() % 1_000_000_000L));
        c.setSolicitud(sol);
        c.setPesoBrutoG(req.pesoBrutoG());
        c.setQuilates(req.quilates());
        c.setPurezaPct(req.purezaPct());
        c.setValorAcordado(req.valorAcordado());
        c.setFecha(req.fecha());
        CompraOro guardada = compras.save(c);
        guardada.setCodigo("CO-" + String.format("%03d", guardada.getId()));
        guardada = compras.save(guardada);

        sol.setEstado(Solicitud.Estado.EN_PROCESO);
        solicitudes.save(sol);

        return ResponseEntity.status(HttpStatus.CREATED).body(toCompraDto(guardada));
    }

    @PostMapping("/refinaciones")
    @Transactional
    public ResponseEntity<RefinacionDto> registrarRefinacion(@Valid @RequestBody RefinacionRequest req) {
        CompraOro compra = compras.findById(req.compraId())
                .orElseThrow(() -> new IllegalArgumentException("Compra no encontrada."));
        if (refinaciones.existsByCompra_Id(compra.getId())) {
            throw new IllegalStateException("Esa compra ya tiene refinación registrada.");
        }

        Refinacion r = new Refinacion();
        r.setCompra(compra);
        r.setOroRecuperadoG(req.oroRecuperadoG());
        r.setPurezaFinalPct(req.purezaFinalPct());
        r.setFechaProceso(req.fechaProceso());
        Refinacion guardada = refinaciones.save(r);

        compra.getSolicitud().setEstado(Solicitud.Estado.FINALIZADA);
        solicitudes.save(compra.getSolicitud());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new RefinacionDto(guardada.getId(), guardada.getOroRecuperadoG(), guardada.getPurezaFinalPct(),
                        guardada.getFechaProceso().toString()));
    }

    // ── Mappers ───────────────────────────────────────────────────────────────
    private SolicitudDto toDto(Solicitud s) {
        List<ItemDto> items = solicitudProductos.findBySolicitudId(s.getId()).stream()
                .map(sp -> new ItemDto(sp.getProducto().getId(), sp.getProducto().getNombre(), sp.getCantidad()))
                .toList();
        return new SolicitudDto(s.getId(), s.getRadicado(),
                s.getCliente().getNombre(), s.getCliente().getId(),
                s.getServicio().getNombre(), s.getServicio().getId(),
                s.getEstado().name(), s.getObservaciones(), s.getCreadaEn().toString(), items);
    }

    private CompraDto toCompraDto(CompraOro c) {
        RefinacionDto ref = refinaciones.findByCompra_Id(c.getId())
                .map(r -> new RefinacionDto(r.getId(), r.getOroRecuperadoG(),
                        r.getPurezaFinalPct(), r.getFechaProceso().toString()))
                .orElse(null);
        return new CompraDto(c.getId(), c.getCodigo(),
                c.getSolicitud().getRadicado(), c.getSolicitud().getCliente().getNombre(),
                c.getPesoBrutoG(), c.getQuilates(), c.getPurezaPct(),
                c.getValorAcordado(), c.getFecha().toString(), ref);
    }
}
