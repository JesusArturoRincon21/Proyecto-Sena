package com.yesidstreasure.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "servicios")
public class Servicio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, length = 60)
    private String nombre;

    @Column(nullable = false, length = 300)
    private String descripcion;

    @Column(name = "precio_ref", length = 80)
    private String precioRef;

    @Column(nullable = false)
    private Boolean activo = true;

    public Integer getId() { return id; }
    public String getNombre() { return nombre; }
    public String getDescripcion() { return descripcion; }
    public String getPrecioRef() { return precioRef; }
    public Boolean getActivo() { return activo; }
}
