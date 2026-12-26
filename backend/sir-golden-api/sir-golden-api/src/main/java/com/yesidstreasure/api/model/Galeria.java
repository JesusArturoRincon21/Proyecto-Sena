package com.yesidstreasure.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "galeria")
public class Galeria {
    public enum Tipo { FOTO, VIDEO }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Tipo tipo;

    @Column(nullable = false, length = 80)
    private String titulo;

    @Column(length = 120)
    private String detalle;

    @Column(nullable = false, length = 150)
    private String archivo;

    @Column(nullable = false)
    private Integer orden;

    public Long getId() { return id; }
    public Tipo getTipo() { return tipo; }
    public String getTitulo() { return titulo; }
    public String getDetalle() { return detalle; }
    public String getArchivo() { return archivo; }
    public Integer getOrden() { return orden; }
}
