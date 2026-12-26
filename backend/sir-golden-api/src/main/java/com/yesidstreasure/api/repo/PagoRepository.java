package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Pago;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PagoRepository extends JpaRepository<Pago, Long> {
    List<Pago> findAllByOrderByFechaDesc();
    List<Pago> findByUsuario_IdOrderByFechaDesc(Long usuarioId);
}
