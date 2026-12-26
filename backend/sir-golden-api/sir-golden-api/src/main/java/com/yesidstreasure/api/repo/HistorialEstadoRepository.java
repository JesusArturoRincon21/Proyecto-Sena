package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.HistorialEstado;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HistorialEstadoRepository extends JpaRepository<HistorialEstado, Long> {
    List<HistorialEstado> findBySolicitud_IdOrderByCambiadoEnAsc(Long solicitudId);
}
