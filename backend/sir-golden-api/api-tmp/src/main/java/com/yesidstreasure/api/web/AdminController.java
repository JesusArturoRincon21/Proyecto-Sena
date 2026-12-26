package com.yesidstreasure.api.web;

import com.yesidstreasure.api.model.*;
import com.yesidstreasure.api.repo.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Rutas exclusivas de ADMINISTRADOR.
 * Personal (usuarios con rol TRABAJADOR/VENDEDOR), pagos, presupuesto.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    // ── DTOs ──────────────────────────────────────────────────────────────────
    public record PersonalDto(Long id, String nombre, String correo, String rol, Boolean activo) {}

    public record CrearPersonalRequest(
        @NotBlank @Size(min = 5, max = 120) String nombre,
        @NotBlank @Email                     String correo,
        @NotBlank                            String rol,          // TRABAJADOR | VENDEDOR
        @NotBlank @Size(min = 8)             String password
    ) {}

    public record PagoDto(
        Long id, String nombreTrabajador, String concepto,
        BigDecimal valor, LocalDate fecha
    ) {}

    public record CrearPagoRequest(
        @NotNull Long usuarioId,
        @NotBlank String concepto,
        @NotNull @DecimalMin("0.01") BigDecimal valor,
        @NotNull LocalDate fecha
    ) {}

    public record ResumenPresupuestoDto(
        BigDecimal presupuesto, BigDecimal totalPagos, BigDecimal disponible
    ) {}

    // ── Repositorios ──────────────────────────────────────────────────────────
    private final UsuarioRepository usuarios;
    private final RolRepository roles;
    private final PagoRepository pagos;
    private final PasswordEncoder encoder;

    public AdminController(UsuarioRepository usuarios, RolRepository roles,
                           PagoRepository pagos, PasswordEncoder encoder) {
        this.usuarios = usuarios;
        this.roles = roles;
        this.pagos = pagos;
        this.encoder = encoder;
    }

    // ── Personal ──────────────────────────────────────────────────────────────
    @GetMapping("/personal")
    public List<PersonalDto> listarPersonal() {
        return usuarios.findAll().stream()
                .filter(u -> !"CLIENTE".equals(u.getRol().getNombre()))
                .map(u -> new PersonalDto(u.getId(), u.getNombre(), u.getCorreo(),
                        u.getRol().getNombre(), u.getActivo()))
                .toList();
    }

    @PostMapping("/personal")
    @Transactional
    public ResponseEntity<PersonalDto> crearPersonal(@Valid @RequestBody CrearPersonalRequest req) {
        if (usuarios.findByCorreoIgnoreCase(req.correo().trim()).isPresent()) {
            throw new IllegalStateException("Ese correo ya está registrado.");
        }
        String rolNombre = req.rol().toUpperCase();
        if (!List.of("TRABAJADOR", "VENDEDOR", "ADMINISTRADOR").contains(rolNombre)) {
            throw new IllegalArgumentException("Rol inválido. Usa TRABAJADOR, VENDEDOR o ADMINISTRADOR.");
        }
        Rol rol = roles.findByNombre(rolNombre)
                .orElseThrow(() -> new IllegalArgumentException("Rol no encontrado: " + rolNombre));

        Usuario u = new Usuario();
        u.setNombre(req.nombre().trim());
        u.setCorreo(req.correo().trim().toLowerCase());
        u.setPasswordHash(encoder.encode(req.password()));
        u.setRol(rol);
        u.setActivo(true);
        Usuario guardado = usuarios.save(u);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new PersonalDto(guardado.getId(), guardado.getNombre(), guardado.getCorreo(), rolNombre, true));
    }

    @PatchMapping("/personal/{id}/activo")
    @Transactional
    public ResponseEntity<?> toggleActivo(@PathVariable Long id,
                                          @RequestBody Map<String, Boolean> body) {
        Usuario u = usuarios.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado."));
        u.setActivo(body.getOrDefault("activo", Boolean.FALSE.equals(u.getActivo())));
        usuarios.save(u);
        return ResponseEntity.ok(Map.of("id", u.getId(), "activo", u.getActivo()));
    }

    // ── Pagos ─────────────────────────────────────────────────────────────────
    @GetMapping("/pagos")
    public List<PagoDto> listarPagos() {
        return pagos.findAllByOrderByFechaDesc().stream()
                .map(p -> new PagoDto(p.getId(),
                        p.getUsuario() != null ? p.getUsuario().getNombre() : "—",
                        p.getConcepto(), p.getValor(), p.getFecha()))
                .toList();
    }

    @PostMapping("/pagos")
    @Transactional
    public ResponseEntity<PagoDto> registrarPago(@Valid @RequestBody CrearPagoRequest req) {
        Usuario u = usuarios.findById(req.usuarioId())
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado."));
        Pago p = new Pago();
        p.setUsuario(u);
        p.setConcepto(req.concepto().trim());
        p.setValor(req.valor());
        p.setFecha(req.fecha());
        pagos.save(p);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new PagoDto(p.getId(), u.getNombre(), p.getConcepto(), p.getValor(), p.getFecha()));
    }

    // ── Presupuesto (simple: suma de pagos) ───────────────────────────────────
    @GetMapping("/presupuesto")
    public ResumenPresupuestoDto resumenPresupuesto(
            @RequestParam(defaultValue = "45000000") BigDecimal presupuesto) {
        BigDecimal total = pagos.findAllByOrderByFechaDesc().stream()
                .map(Pago::getValor)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new ResumenPresupuestoDto(presupuesto, total, presupuesto.subtract(total));
    }
}
