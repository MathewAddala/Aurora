package com.aurora.settlement.dto;

import java.time.LocalDateTime;

public class LedgerBlockDto {
    private Long blockId;
    private Long blockIndex;
    private String previousHash;
    private String blockHash;
    private Long settlementId;
    private String transactionPayload;
    private Integer nonce;
    private LocalDateTime timestamp;

    public LedgerBlockDto() {}

    public Long getBlockId() {
        return blockId;
    }

    public void setBlockId(Long blockId) {
        this.blockId = blockId;
    }

    public Long getBlockIndex() {
        return blockIndex;
    }

    public void setBlockIndex(Long blockIndex) {
        this.blockIndex = blockIndex;
    }

    public String getPreviousHash() {
        return previousHash;
    }

    public void setPreviousHash(String previousHash) {
        this.previousHash = previousHash;
    }

    public String getBlockHash() {
        return blockHash;
    }

    public void setBlockHash(String blockHash) {
        this.blockHash = blockHash;
    }

    public Long getSettlementId() {
        return settlementId;
    }

    public void setSettlementId(Long settlementId) {
        this.settlementId = settlementId;
    }

    public String getTransactionPayload() {
        return transactionPayload;
    }

    public void setTransactionPayload(String transactionPayload) {
        this.transactionPayload = transactionPayload;
    }

    public Integer getNonce() {
        return nonce;
    }

    public void setNonce(Integer nonce) {
        this.nonce = nonce;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
