package com.aurora.prosumer.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProsumerDto {
    private Long prosumerId;
    private String name;
    private String email;
    private String gridNodeId;
    private String role;
    private BigDecimal walletBalance;
    private Double solarCapacityKw;
    private Double batteryStorageKwh;
    private LocalDateTime createdAt;

    public ProsumerDto() {}

    public Long getProsumerId() {
        return prosumerId;
    }

    public void setProsumerId(Long prosumerId) {
        this.prosumerId = prosumerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getGridNodeId() {
        return gridNodeId;
    }

    public void setGridNodeId(String gridNodeId) {
        this.gridNodeId = gridNodeId;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public BigDecimal getWalletBalance() {
        return walletBalance;
    }

    public void setWalletBalance(BigDecimal walletBalance) {
        this.walletBalance = walletBalance;
    }

    public Double getSolarCapacityKw() {
        return solarCapacityKw;
    }

    public void setSolarCapacityKw(Double solarCapacityKw) {
        this.solarCapacityKw = solarCapacityKw;
    }

    public Double getBatteryStorageKwh() {
        return batteryStorageKwh;
    }

    public void setBatteryStorageKwh(Double batteryStorageKwh) {
        this.batteryStorageKwh = batteryStorageKwh;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
