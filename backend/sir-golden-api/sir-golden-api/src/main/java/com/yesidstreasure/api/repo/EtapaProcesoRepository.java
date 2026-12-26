package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.EtapaProceso;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EtapaProcesoRepository extends JpaRepository<EtapaProceso, Integer> {
    List<EtapaProceso> findAllByOrderByOrdenAsc();
}
