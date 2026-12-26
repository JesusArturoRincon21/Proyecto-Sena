package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Servicio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServicioRepository extends JpaRepository<Servicio, Integer> {
    List<Servicio> findByActivoTrueOrderById();
}
