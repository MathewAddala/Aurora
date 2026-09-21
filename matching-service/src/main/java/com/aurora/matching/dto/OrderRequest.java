package com.aurora.matching.dto;

import java.math.BigDecimal;

public class OrderRequest {
    private Long prosumerId;
    private String orderType; // SELL_SURPLUS, BUY_DEMAND
    private BigDecimal energyAmount; // kWh
    private BigDecimal pricePerKwh; // $/kWh

    public OrderRequest() {}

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

    public BigDecimal getPricePerKwh() {
        return pricePerKwh;
    }

    public void setPricePerKwh(BigDecimal pricePerKwh) {
        this.pricePerKwh = pricePerKwh;
    }
}
