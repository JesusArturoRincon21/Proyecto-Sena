package com.yesidstreasure.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "etapas_proceso")
public class EtapaProceso {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true)
    private Integer orden;

    @Column(nullable = false, length = 80)
    private String titulo;

    @Column(nullable = false, length = 400)
    private String descripcion;

    public Integer getId() { return id; }
    public Integer getOrden() { return orden; }
    public String getTitulo() { return titulo; }
    public String getDescripcion() { return descripcion; }
}
