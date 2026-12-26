package com.yesidstreasure.api.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "compras_oro")
public class CompraOro {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 10)
    private String codigo;

    @OneToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "solicitud_id")
    private Solicitud solicitud;

    @Column(name = "peso_bruto_g", nullable = false, precision = 10, scale = 2)
    private BigDecimal pesoBrutoG;

    @Column(nullable = false)
    private Integer quilates;

    @Column(name = "pureza_pct", nullable = false, precision = 5, scale = 2)
    private BigDecimal purezaPct;

    @Column(name = "valor_acordado", nullable = false, precision = 14, scale = 2)
    private BigDecimal valorAcordado;

    @Column(nullable = false)
    private LocalDate fecha;

    public Long getId() { return id; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public Solicitud getSolicitud() { return solicitud; }
    public void setSolicitud(Solicitud solicitud) { this.solicitud = solicitud; }
    public BigDecimal getPesoBrutoG() { return pesoBrutoG; }
    public void setPesoBrutoG(BigDecimal pesoBrutoG) { this.pesoBrutoG = pesoBrutoG; }
    public Integer getQuilates() { return quilates; }
    public void setQuilates(Integer quilates) { this.quilates = quilates; }
    public BigDecimal getPurezaPct() { return purezaPct; }
    public void setPurezaPct(BigDecimal purezaPct) { this.purezaPct = purezaPct; }
    public BigDecimal getValorAcordado() { return valorAcordado; }
    public void setValorAcordado(BigDecimal valorAcordado) { this.valorAcordado = valorAcordado; }
    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }
}
