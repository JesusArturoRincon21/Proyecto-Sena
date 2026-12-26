package com.yesidstreasure.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "solicitud_productos")
public class SolicitudProducto {
    @EmbeddedId
    private SolicitudProductoId id = new SolicitudProductoId();

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("solicitudId")
    @JoinColumn(name = "solicitud_id")
    private Solicitud solicitud;

    @ManyToOne(fetch = FetchType.EAGER)
    @MapsId("productoId")
    @JoinColumn(name = "producto_id")
    private Producto producto;

    @Column(nullable = false)
    private Integer cantidad = 1;

    public SolicitudProductoId getId() { return id; }
    public Solicitud getSolicitud() { return solicitud; }
    public void setSolicitud(Solicitud solicitud) { this.solicitud = solicitud; }
    public Producto getProducto() { return producto; }
    public void setProducto(Producto producto) { this.producto = producto; }
    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
}
