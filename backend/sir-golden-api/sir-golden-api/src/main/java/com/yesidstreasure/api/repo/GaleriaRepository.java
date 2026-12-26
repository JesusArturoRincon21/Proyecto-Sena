package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Galeria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GaleriaRepository extends JpaRepository<Galeria, Long> {
    List<Galeria> findAllByOrderByOrdenAsc();
}
