package com.aurora.matching.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "trades")
public class Trade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "trade_id")
    private Long tradeId;

    @Column(name = "seller_id", nullable = false)
    private Long sellerId;

    @Column(name = "buyer_id", nullable = false)
    private Long buyerId;

    @Column(name = "sell_order_id")
    private Long sellOrderId;

    @Column(name = "buy_order_id")
    private Long buyOrderId;

    @Column(name = "energy_amount", precision = 10, scale = 3, nullable = false)
    private BigDecimal energyAmount; // kWh

    @Column(name = "clearing_price", precision = 8, scale = 4, nullable = false)
    private BigDecimal clearingPrice; // $/kWh

    @Column(name = "total_cost", precision = 10, scale = 2)
    private BigDecimal totalCost; // energyAmount * clearingPrice

    @Column(name = "trade_status", nullable = false)
    private String tradeStatus = "MATCHED"; // MATCHED, SETTLED, PENDING, FAILED

    @Column(name = "matched_at")
    private LocalDateTime matchedAt = LocalDateTime.now();

    public Trade() {}

    public Trade(Long sellerId, Long buyerId, Long sellOrderId, Long buyOrderId, BigDecimal energyAmount, BigDecimal clearingPrice) {
        this.sellerId = sellerId;
        this.buyerId = buyerId;
        this.sellOrderId = sellOrderId;
        this.buyOrderId = buyOrderId;
        this.energyAmount = energyAmount;
        this.clearingPrice = clearingPrice;
        this.totalCost = energyAmount.multiply(clearingPrice);
        this.tradeStatus = "MATCHED";
        this.matchedAt = LocalDateTime.now();
    }

    public Long getTradeId() {
        return tradeId;
    }

    public void setTradeId(Long tradeId) {
        this.tradeId = tradeId;
    }

    public Long getSellerId() {
        return sellerId;
    }

    public void setSellerId(Long sellerId) {
        this.sellerId = sellerId;
    }

    public Long getBuyerId() {
        return buyerId;
    }

    public void setBuyerId(Long buyerId) {
        this.buyerId = buyerId;
    }

    public Long getSellOrderId() {
        return sellOrderId;
    }

    public void setSellOrderId(Long sellOrderId) {
        this.sellOrderId = sellOrderId;
    }

    public Long getBuyOrderId() {
        return buyOrderId;
    }

    public void setBuyOrderId(Long buyOrderId) {
        this.buyOrderId = buyOrderId;
    }

    public BigDecimal getEnergyAmount() {
        return energyAmount;
    }

    public void setEnergyAmount(BigDecimal energyAmount) {
        this.energyAmount = energyAmount;
    }

    public BigDecimal getClearingPrice() {
        return clearingPrice;
    }

    public void setClearingPrice(BigDecimal clearingPrice) {
        this.clearingPrice = clearingPrice;
    }

    public BigDecimal getTotalCost() {
        return totalCost;
    }

    public void setTotalCost(BigDecimal totalCost) {
        this.totalCost = totalCost;
    }

    public String getTradeStatus() {
        return tradeStatus;
    }

    public void setTradeStatus(String tradeStatus) {
        this.tradeStatus = tradeStatus;
    }

    public LocalDateTime getMatchedAt() {
        return matchedAt;
    }

    public void setMatchedAt(LocalDateTime matchedAt) {
        this.matchedAt = matchedAt;
    }
}
