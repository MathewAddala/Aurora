package com.aurora.matching.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "energy_orders")
public class EnergyOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_id")
    private Long orderId;

    @Column(name = "prosumer_id", nullable = false)
    private Long prosumerId;

    @Column(name = "order_type", nullable = false)
    private String orderType; // SELL_SURPLUS, BUY_DEMAND

    @Column(name = "energy_amount", precision = 10, scale = 3, nullable = false)
    private BigDecimal energyAmount; // Total kWh

    @Column(name = "remaining_amount", precision = 10, scale = 3, nullable = false)
    private BigDecimal remainingAmount; // Available unfulfilled kWh

    @Column(name = "price_per_kwh", precision = 8, scale = 4, nullable = false)
    private BigDecimal pricePerKwh; // Limit price in $/kWh

    @Column(name = "status", nullable = false)
    private String status = "OPEN"; // OPEN, PARTIALLY_FILLED, FILLED, CANCELLED

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public EnergyOrder() {}

    public EnergyOrder(Long prosumerId, String orderType, BigDecimal energyAmount, BigDecimal pricePerKwh) {
        this.prosumerId = prosumerId;
        this.orderType = orderType;
        this.energyAmount = energyAmount;
        this.remainingAmount = energyAmount;
        this.pricePerKwh = pricePerKwh;
        this.status = "OPEN";
        this.createdAt = LocalDateTime.now();
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public Long getProsumerId() {
        return prosumerId;
    }

    public void setProsumerId(Long prosumerId) {
        this.prosumerId = prosumerId;
    }

    public String getOrderType() {
        return orderType;
    }

    public void setOrderType(String orderType) {
        this.orderType = orderType;
    }

    public BigDecimal getEnergyAmount() {
        return energyAmount;
    }

    public void setEnergyAmount(BigDecimal energyAmount) {
        this.energyAmount = energyAmount;
    }

    public BigDecimal getRemainingAmount() {
        return remainingAmount;
    }

    public void setRemainingAmount(BigDecimal remainingAmount) {
        this.remainingAmount = remainingAmount;
    }

    public BigDecimal getPricePerKwh() {
        return pricePerKwh;
    }

    public void setPricePerKwh(BigDecimal pricePerKwh) {
        this.pricePerKwh = pricePerKwh;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
