package com.aurora.prosumer.dto;

import java.math.BigDecimal;

public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String gridNodeId;
    private String role = "PROSUMER";
    private BigDecimal initialBalance = BigDecimal.valueOf(500.00);
    private Double solarCapacityKw = 5.0;
    private Double batteryStorageKwh = 10.0;

    public RegisterRequest() {}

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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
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

    public BigDecimal getInitialBalance() {
        return initialBalance;
    }

    public void setInitialBalance(BigDecimal initialBalance) {
        this.initialBalance = initialBalance;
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
}
