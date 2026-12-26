package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    Optional<Cliente> findByDocumento(String documento);
    Optional<Cliente> findByUsuario_Id(Long usuarioId);
    boolean existsByDocumento(String documento);
}
