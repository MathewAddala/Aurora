package com.aurora.settlement.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class SettlementDto {
    private Long settlementId;
    private Long tradeId;
    private Long sellerId;
    private Long buyerId;
    private BigDecimal transferAmount;
    private String settlementStatus;
    private String cryptoHash;
    private LocalDateTime completedAt;

    public SettlementDto() {}

    public Long getSettlementId() {
        return settlementId;
    }

    public void setSettlementId(Long settlementId) {
        this.settlementId = settlementId;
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

    public BigDecimal getTransferAmount() {
        return transferAmount;
    }

    public void setTransferAmount(BigDecimal transferAmount) {
        this.transferAmount = transferAmount;
    }

    public String getSettlementStatus() {
        return settlementStatus;
    }

    public void setSettlementStatus(String settlementStatus) {
        this.settlementStatus = settlementStatus;
    }

    public String getCryptoHash() {
        return cryptoHash;
    }

    public void setCryptoHash(String cryptoHash) {
        this.cryptoHash = cryptoHash;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }
}
