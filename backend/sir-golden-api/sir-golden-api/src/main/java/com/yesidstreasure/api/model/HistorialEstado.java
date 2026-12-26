package com.yesidstreasure.api.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "historial_estados")
public class HistorialEstado {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "solicitud_id")
    private Solicitud solicitud;

    @Enumerated(EnumType.STRING)
    @Column(name = "estado_anterior")
    private Solicitud.Estado estadoAnterior;

    @Enumerated(EnumType.STRING)
    @Column(name = "estado_nuevo", nullable = false)
    private Solicitud.Estado estadoNuevo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @Column(name = "cambiado_en", nullable = false, updatable = false)
    private LocalDateTime cambiadoEn = LocalDateTime.now();

    public Long getId() { return id; }
    public Solicitud getSolicitud() { return solicitud; }
    public void setSolicitud(Solicitud solicitud) { this.solicitud = solicitud; }
    public Solicitud.Estado getEstadoAnterior() { return estadoAnterior; }
    public void setEstadoAnterior(Solicitud.Estado estadoAnterior) { this.estadoAnterior = estadoAnterior; }
    public Solicitud.Estado getEstadoNuevo() { return estadoNuevo; }
    public void setEstadoNuevo(Solicitud.Estado estadoNuevo) { this.estadoNuevo = estadoNuevo; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public LocalDateTime getCambiadoEn() { return cambiadoEn; }
}
