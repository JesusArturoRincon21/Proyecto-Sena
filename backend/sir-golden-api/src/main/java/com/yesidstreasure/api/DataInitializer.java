package com.yesidstreasure.api;

import com.yesidstreasure.api.repo.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Solo desarrollo: los usuarios de ejemplo del script SQL traen un marcador en lugar del hash.
 * Aqui se reemplaza por el BCrypt de "Oro12345". Se desactiva con app.dev-passwords=false.
 */
@Component
public class DataInitializer implements CommandLineRunner {
    private static final String MARCADOR = "CAMBIAR_POR_HASH_BCRYPT";

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final boolean activo;

    public DataInitializer(UsuarioRepository usuarios, PasswordEncoder encoder,
                           @Value("${app.dev-passwords}") boolean activo) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.activo = activo;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!activo) return;
        usuarios.findAll().forEach(u -> {
            if (MARCADOR.equals(u.getPasswordHash())) {
                u.setPasswordHash(encoder.encode("Oro12345"));
                usuarios.save(u);
            }
        });
    }
}
