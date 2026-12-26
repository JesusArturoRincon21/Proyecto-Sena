package com.yesidstreasure.api.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "refinaciones")
public class Refinacion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "compra_id")
    private CompraOro compra;

    @Column(name = "oro_recuperado_g", nullable = false, precision = 10, scale = 2)
    private BigDecimal oroRecuperadoG;

    @Column(name = "pureza_final_pct", nullable = false, precision = 5, scale = 2)
    private BigDecimal purezaFinalPct;

    @Column(name = "fecha_proceso", nullable = false)
    private LocalDate fechaProceso;

    public Long getId() { return id; }
    public CompraOro getCompra() { return compra; }
    public void setCompra(CompraOro compra) { this.compra = compra; }
    public BigDecimal getOroRecuperadoG() { return oroRecuperadoG; }
    public void setOroRecuperadoG(BigDecimal oroRecuperadoG) { this.oroRecuperadoG = oroRecuperadoG; }
    public BigDecimal getPurezaFinalPct() { return purezaFinalPct; }
    public void setPurezaFinalPct(BigDecimal purezaFinalPct) { this.purezaFinalPct = purezaFinalPct; }
    public LocalDate getFechaProceso() { return fechaProceso; }
    public void setFechaProceso(LocalDate fechaProceso) { this.fechaProceso = fechaProceso; }
}
