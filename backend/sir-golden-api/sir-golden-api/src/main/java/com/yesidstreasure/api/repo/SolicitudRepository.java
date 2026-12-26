package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SolicitudRepository extends JpaRepository<Solicitud, Long> {
    List<Solicitud> findAllByOrderByCreadaEnDesc();
    List<Solicitud> findByEstadoOrderByCreadaEnDesc(Solicitud.Estado estado);
    List<Solicitud> findByCliente_IdOrderByCreadaEnDesc(Long clienteId);
    Optional<Solicitud> findByRadicado(String radicado);
    long countByEstado(Solicitud.Estado estado);
}
