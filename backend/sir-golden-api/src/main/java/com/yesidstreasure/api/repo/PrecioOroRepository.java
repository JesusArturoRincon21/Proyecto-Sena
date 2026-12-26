package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.PrecioOro;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PrecioOroRepository extends JpaRepository<PrecioOro, Long> {
    Optional<PrecioOro> findTopByQuilatesOrderByVigentDesdeDesc(Integer quilates);
}
