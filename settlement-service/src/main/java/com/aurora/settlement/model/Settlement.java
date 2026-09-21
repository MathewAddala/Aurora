package com.aurora.settlement.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "settlements")
public class Settlement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "settlement_id")
    private Long settlementId;

    @Column(name = "trade_id", nullable = false)
    private Long tradeId;

    @Column(name = "seller_id", nullable = false)
    private Long sellerId;

    @Column(name = "buyer_id", nullable = false)
    private Long buyerId;

    @Column(name = "transfer_amount", precision = 10, scale = 2, nullable = false)
    private BigDecimal transferAmount;

    @Column(name = "settlement_status", nullable = false)
    private String settlementStatus = "COMPLETED"; // COMPLETED, PENDING, DISPUTED

    @Column(name = "crypto_hash")
    private String cryptoHash;

    @Column(name = "completed_at")
    private LocalDateTime completedAt = LocalDateTime.now();

    public Settlement() {}

    public Settlement(Long tradeId, Long sellerId, Long buyerId, BigDecimal transferAmount, String settlementStatus, String cryptoHash) {
        this.tradeId = tradeId;
        this.sellerId = sellerId;
        this.buyerId = buyerId;
        this.transferAmount = transferAmount;
        this.settlementStatus = settlementStatus;
        this.cryptoHash = cryptoHash;
        this.completedAt = LocalDateTime.now();
    }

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
