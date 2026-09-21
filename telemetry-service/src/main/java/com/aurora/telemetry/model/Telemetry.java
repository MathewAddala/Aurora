package com.aurora.telemetry.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "telemetry_readings")
public class Telemetry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "reading_id")
    private Long readingId;

    @Column(name = "prosumer_id", nullable = false)
    private Long prosumerId;

    @Column(name = "energy_generated", precision = 10, scale = 3, nullable = false)
    private BigDecimal energyGenerated; // in kWh

    @Column(name = "energy_consumed", precision = 10, scale = 3, nullable = false)
    private BigDecimal energyConsumed; // in kWh

    @Column(name = "net_surplus", precision = 10, scale = 3, nullable = false)
    private BigDecimal netSurplus; // generated - consumed

    @Column(name = "solar_irradiance")
    private Double solarIrradiance = 850.0; // W/m^2

    @Column(name = "recorded_at", nullable = false)
    private LocalDateTime recordedAt = LocalDateTime.now();

    public Telemetry() {
    }

    public Telemetry(Long prosumerId, BigDecimal energyGenerated, BigDecimal energyConsumed, Double solarIrradiance) {
        this.prosumerId = prosumerId;
        this.energyGenerated = energyGenerated;
        this.energyConsumed = energyConsumed;
        this.netSurplus = energyGenerated.subtract(energyConsumed);
        this.solarIrradiance = solarIrradiance;
        this.recordedAt = LocalDateTime.now();
    }

    // Getters and Setters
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
        if (this.energyConsumed != null) {
            this.netSurplus = this.energyGenerated.subtract(this.energyConsumed);
        }
    }

    public BigDecimal getEnergyConsumed() {
        return energyConsumed;
    }

    public void setEnergyConsumed(BigDecimal energyConsumed) {
        this.energyConsumed = energyConsumed;
        if (this.energyGenerated != null) {
            this.netSurplus = this.energyGenerated.subtract(this.energyConsumed);
        }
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
