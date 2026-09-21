package com.aurora.telemetry.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TelemetryDto {
    private Long readingId;
    private Long prosumerId;
    private BigDecimal energyGenerated;
    private BigDecimal energyConsumed;
    private BigDecimal netSurplus;
    private Double solarIrradiance;
    private LocalDateTime recordedAt;

    public TelemetryDto() {}

    public Long getReadingId() {
        return readingId;
    }

    public void setReadingId(Long readingId) {
        this.readingId = readingId;
    }

    public Long getProsumerId() {
        return prosumerId;
    }

    public void setProsumerId(Long prosumerId) {
        this.prosumerId = prosumerId;
    }

    public BigDecimal getEnergyGenerated() {
        return energyGenerated;
    }

    public void setEnergyGenerated(BigDecimal energyGenerated) {
        this.energyGenerated = energyGenerated;
    }

    public BigDecimal getEnergyConsumed() {
        return energyConsumed;
    }

    public void setEnergyConsumed(BigDecimal energyConsumed) {
        this.energyConsumed = energyConsumed;
    }

    public BigDecimal getNetSurplus() {
        return netSurplus;
    }

    public void setNetSurplus(BigDecimal netSurplus) {
        this.netSurplus = netSurplus;
    }

    public Double getSolarIrradiance() {
        return solarIrradiance;
    }

    public void setSolarIrradiance(Double solarIrradiance) {
        this.solarIrradiance = solarIrradiance;
    }

    public LocalDateTime getRecordedAt() {
        return recordedAt;
    }

    public void setRecordedAt(LocalDateTime recordedAt) {
        this.recordedAt = recordedAt;
    }
}
