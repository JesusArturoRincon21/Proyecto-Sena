package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Refinacion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RefinacionRepository extends JpaRepository<Refinacion, Long> {
    Optional<Refinacion> findByCompra_Id(Long compraId);
    boolean existsByCompra_Id(Long compraId);
}
