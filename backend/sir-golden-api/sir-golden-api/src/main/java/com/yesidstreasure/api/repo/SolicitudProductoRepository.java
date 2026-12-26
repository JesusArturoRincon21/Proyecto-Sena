package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.SolicitudProducto;
import com.yesidstreasure.api.model.SolicitudProductoId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface SolicitudProductoRepository extends JpaRepository<SolicitudProducto, SolicitudProductoId> {

    @Query("SELECT sp FROM SolicitudProducto sp WHERE sp.solicitud.id = :solicitudId")
    List<SolicitudProducto> findBySolicitudId(@Param("solicitudId") Long solicitudId);
}
