package com.aurora.prosumer.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "prosumers")
public class Prosumer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prosumer_id")
    private Long prosumerId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(name = "grid_node_id", nullable = false)
    private String gridNodeId;

    @Column(nullable = false)
    private String role; // PROSUMER, GRID_OPERATOR

    @Column(name = "wallet_balance", precision = 12, scale = 2)
    private BigDecimal walletBalance = BigDecimal.valueOf(500.00);

    @Column(name = "solar_capacity_kw")
    private Double solarCapacityKw = 5.0;

    @Column(name = "battery_storage_kwh")
    private Double batteryStorageKwh = 10.0;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Prosumer() {
    }

    public Prosumer(Long prosumerId, String name, String email, String password, String gridNodeId, String role, BigDecimal walletBalance, Double solarCapacityKw, Double batteryStorageKwh) {
        this.prosumerId = prosumerId;
        this.name = name;
        this.email = email;
        this.password = password;
        this.gridNodeId = gridNodeId;
        this.role = role;
        this.walletBalance = walletBalance;
        this.solarCapacityKw = solarCapacityKw;
        this.batteryStorageKwh = batteryStorageKwh;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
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
