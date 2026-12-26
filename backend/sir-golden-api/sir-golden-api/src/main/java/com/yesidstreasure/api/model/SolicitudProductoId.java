package com.yesidstreasure.api.model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class SolicitudProductoId implements Serializable {
    private Long solicitudId;
    private Long productoId;

    public Long getSolicitudId() { return solicitudId; }
    public void setSolicitudId(Long solicitudId) { this.solicitudId = solicitudId; }
    public Long getProductoId() { return productoId; }
    public void setProductoId(Long productoId) { this.productoId = productoId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SolicitudProductoId)) return false;
        SolicitudProductoId that = (SolicitudProductoId) o;
        return Objects.equals(solicitudId, that.solicitudId) && Objects.equals(productoId, that.productoId);
    }

    @Override
    public int hashCode() { return Objects.hash(solicitudId, productoId); }
}
