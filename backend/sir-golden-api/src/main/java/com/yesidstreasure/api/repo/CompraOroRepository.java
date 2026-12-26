package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.CompraOro;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CompraOroRepository extends JpaRepository<CompraOro, Long> {
    List<CompraOro> findAllByOrderByFechaDesc();
    Optional<CompraOro> findBySolicitud_Id(Long solicitudId);
    boolean existsBySolicitud_Id(Long solicitudId);
}
