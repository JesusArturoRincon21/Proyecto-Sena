package com.yesidstreasure.api.repo;

import com.yesidstreasure.api.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByActivoTrueOrderByCodigo();
    List<Producto> findByActivoTrueAndCategoria_NombreIgnoreCaseOrderByCodigo(String categoria);
}
