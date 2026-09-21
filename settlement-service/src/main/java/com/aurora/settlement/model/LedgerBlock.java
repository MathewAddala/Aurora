package com.aurora.settlement.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ledger_blocks")
public class LedgerBlock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "block_id")
    private Long blockId;

    @Column(name = "block_index", nullable = false)
    private Long blockIndex;

    @Column(name = "previous_hash", nullable = false, length = 64)
    private String previousHash;

    @Column(name = "block_hash", nullable = false, length = 64)
    private String blockHash;

    @Column(name = "settlement_id")
    private Long settlementId;

    @Column(name = "transaction_payload", length = 2000, nullable = false)
    private String transactionPayload;

    @Column(name = "nonce", nullable = false)
    private Integer nonce;

    @Column(name = "timestamp", nullable = false)
    private LocalDateTime timestamp = LocalDateTime.now();

    public LedgerBlock() {}

    public LedgerBlock(Long blockIndex, String previousHash, String blockHash, Long settlementId, String transactionPayload, Integer nonce) {
        this.blockIndex = blockIndex;
        this.previousHash = previousHash;
        this.blockHash = blockHash;
        this.settlementId = settlementId;
        this.transactionPayload = transactionPayload;
        this.nonce = nonce;
        this.timestamp = LocalDateTime.now();
    }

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
