package com.yesidstreasure.api.web;

import com.yesidstreasure.api.model.*;
import com.yesidstreasure.api.repo.*;
import com.yesidstreasure.api.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    public record LoginRequest(@NotBlank @Email String correo, @NotBlank String password) {}
    public record LoginResponse(String token, String rol, String nombre, String correo, Long clienteId) {}

    public record RegistroRequest(
        @NotBlank @Size(min = 5, max = 120) String nombre,
        @NotBlank @Size(min = 6, max = 12) String documento,
        @NotBlank String telefono,
        @NotBlank @Email String correo,
        @NotBlank @Size(min = 8) String password
    ) {}

    public record SolicitudResumenDto(
        Long id, String radicado, String servicio, String estado, String creadaEn
    ) {}

    private final UsuarioRepository usuarios;
    private final RolRepository roles;
    private final ClienteRepository clientes;
    private final SolicitudRepository solicitudes;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UsuarioRepository usuarios, RolRepository roles,
                          ClienteRepository clientes, SolicitudRepository solicitudes,
                          PasswordEncoder encoder, JwtService jwt) {
        this.usuarios = usuarios;
        this.roles = roles;
        this.clientes = clientes;
        this.solicitudes = solicitudes;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    // ── Login ──────────────────────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        Usuario u = usuarios.findByCorreoIgnoreCase(req.correo().trim()).orElse(null);
        if (u == null || !Boolean.TRUE.equals(u.getActivo())
                || !encoder.matches(req.password(), u.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("mensaje", "Credenciales inválidas"));
        }
        String rol = u.getRol().getNombre();
        Long clienteId = clientes.findByUsuario_Id(u.getId()).map(Cliente::getId).orElse(null);
        return ResponseEntity.ok(new LoginResponse(
                jwt.generar(u.getCorreo(), rol), rol, u.getNombre(), u.getCorreo(), clienteId));
    }

    // ── Registro de cliente ────────────────────────────────────────────────────
    @PostMapping("/registro")
    @Transactional
    public ResponseEntity<?> registro(@Valid @RequestBody RegistroRequest req) {
        if (usuarios.findByCorreoIgnoreCase(req.correo().trim()).isPresent()) {
            throw new IllegalStateException("Ese correo ya tiene una cuenta registrada.");
        }
        if (clientes.existsByDocumento(req.documento().trim())) {
            throw new IllegalStateException("Ese documento ya está registrado.");
        }

        Rol rolCliente = roles.findByNombre("CLIENTE")
                .orElseThrow(() -> new IllegalStateException("Rol CLIENTE no encontrado en BD."));

        usuarios.save(construirUsuario(req, rolCliente));
        Usuario guardado = usuarios.findByCorreoIgnoreCase(req.correo().trim()).orElseThrow();

        Cliente c = new Cliente();
        c.setNombre(req.nombre().trim());
        c.setDocumento(req.documento().trim());
        c.setCorreo(req.correo().trim().toLowerCase());
        c.setTelefono(req.telefono().trim());
        c.setUsuario(guardado);
        Cliente clienteGuardado = clientes.save(c);

        String token = jwt.generar(guardado.getCorreo(), "CLIENTE");
        return ResponseEntity.status(HttpStatus.CREATED).body(
                new LoginResponse(token, "CLIENTE", req.nombre().trim(),
                        req.correo().trim().toLowerCase(), clienteGuardado.getId()));
    }

    // ── Mis solicitudes ────────────────────────────────────────────────────────
    @GetMapping("/mis-solicitudes")
    public ResponseEntity<?> misSolicitudes(Authentication auth) {
        Usuario u = usuarios.findByCorreoIgnoreCase(auth.getName()).orElseThrow();
        Cliente c = clientes.findByUsuario_Id(u.getId()).orElse(null);
        if (c == null) {
            return ResponseEntity.ok(List.of());
        }
        List<SolicitudResumenDto> lista = solicitudes
                .findByCliente_IdOrderByCreadaEnDesc(c.getId())
                .stream()
                .map(s -> new SolicitudResumenDto(
                        s.getId(),
                        s.getRadicado(),
                        s.getServicio().getNombre(),
                        s.getEstado().name(),
                        s.getCreadaEn().toString()))
                .toList();
        return ResponseEntity.ok(lista);
    }

    // ── Me ────────────────────────────────────────────────────────────────────
    @GetMapping("/me")
    public Map<String, Object> me(Authentication auth) {
        return Map.of("correo", auth.getName(),
                "roles", auth.getAuthorities().stream().map(a -> a.getAuthority()).toList());
    }

    // ── Helpers ───────────────────────────────────────────────────────────────
    private Usuario construirUsuario(RegistroRequest req, Rol rol) {
        Usuario u = new Usuario();
        u.setNombre(req.nombre().trim());
        u.setCorreo(req.correo().trim().toLowerCase());
        u.setPasswordHash(encoder.encode(req.password()));
        u.setRol(rol);
        return u;
    }
}
