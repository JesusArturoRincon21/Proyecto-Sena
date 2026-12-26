package com.yesidstreasure.api.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "precios_oro")
public class PrecioOro {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer quilates;

    @Column(name = "precio_gramo", nullable = false, precision = 14, scale = 2)
    private BigDecimal precioGramo;

    @Column(name = "vigente_desde", nullable = false)
    private LocalDate vigentDesde;

    public Long getId() { return id; }
    public Integer getQuilates() { return quilates; }
    public BigDecimal getPrecioGramo() { return precioGramo; }
    public LocalDate getVigentDesde() { return vigentDesde; }
}
