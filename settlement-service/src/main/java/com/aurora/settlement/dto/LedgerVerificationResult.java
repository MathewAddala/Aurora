package com.aurora.settlement.dto;

import java.util.List;

public class LedgerVerificationResult {
    private boolean valid;
    private int totalBlocks;
    private String genesisHash;
    private String latestBlockHash;
    private String statusMessage;
    private List<String> auditLogs;

    public LedgerVerificationResult() {}

    public LedgerVerificationResult(boolean valid, int totalBlocks, String genesisHash, String latestBlockHash, String statusMessage, List<String> auditLogs) {
        this.valid = valid;
        this.totalBlocks = totalBlocks;
        this.genesisHash = genesisHash;
        this.latestBlockHash = latestBlockHash;
        this.statusMessage = statusMessage;
        this.auditLogs = auditLogs;
    }

    public boolean isValid() {
        return valid;
    }

    public void setValid(boolean valid) {
        this.valid = valid;
    }

    public int getTotalBlocks() {
        return totalBlocks;
    }

    public void setTotalBlocks(int totalBlocks) {
        this.totalBlocks = totalBlocks;
    }

    public String getGenesisHash() {
        return genesisHash;
    }

    public void setGenesisHash(String genesisHash) {
        this.genesisHash = genesisHash;
    }

    public String getLatestBlockHash() {
        return latestBlockHash;
    }

    public void setLatestBlockHash(String latestBlockHash) {
        this.latestBlockHash = latestBlockHash;
    }

    public String getStatusMessage() {
        return statusMessage;
    }

    public void setStatusMessage(String statusMessage) {
        this.statusMessage = statusMessage;
    }

    public List<String> getAuditLogs() {
        return auditLogs;
    }

    public void setAuditLogs(List<String> auditLogs) {
        this.auditLogs = auditLogs;
    }
}
