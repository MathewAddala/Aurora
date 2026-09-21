package com.aurora.prosumer.dto;

import java.math.BigDecimal;

public class AuthResponse {
    private String token;
    private Long prosumerId;
    private String name;
    private String email;
    private String gridNodeId;
    private String role;
    private BigDecimal walletBalance;

    public AuthResponse() {}

    public AuthResponse(String token, Long prosumerId, String name, String email, String gridNodeId, String role, BigDecimal walletBalance) {
        this.token = token;
        this.prosumerId = prosumerId;
        this.name = name;
        this.email = email;
        this.gridNodeId = gridNodeId;
        this.role = role;
        this.walletBalance = walletBalance;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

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
}
