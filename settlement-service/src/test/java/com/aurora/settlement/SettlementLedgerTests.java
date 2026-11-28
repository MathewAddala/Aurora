package com.aurora.settlement;

import com.aurora.settlement.dto.LedgerVerificationResult;
import com.aurora.settlement.dto.SettlementDto;
import com.aurora.settlement.dto.SettlementRequest;
import com.aurora.settlement.service.SettlementService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class SettlementLedgerTests {

    @Autowired
    private SettlementService settlementService;

    @Test
    @DisplayName("Verify atomic settlement transfer and SHA-256 blockchain ledger integrity using AssertJ")
    void testSettlementExecutionAndCryptographicIntegrity() {
        SettlementRequest req = new SettlementRequest();
        req.setTradeId(888L);
        req.setSellerId(1L);
        req.setBuyerId(2L);
        req.setTransferAmount(BigDecimal.valueOf(14.75));

        SettlementDto settlement = settlementService.executeSettlement(req);
        
        // AssertJ Fluent Assertions
        assertThat(settlement).isNotNull();
        assertThat(settlement.getSettlementId()).isNotNull();
        assertThat(settlement.getCryptoHash()).isNotNull().hasSize(64); // SHA-256 is 64 hex characters
        assertThat(settlement.getSettlementStatus()).isEqualTo("COMPLETED");

        LedgerVerificationResult verification = settlementService.verifyLedgerIntegrity();
        assertThat(verification.isValid()).isTrue();
        assertThat(verification.getTotalBlocks()).isGreaterThanOrEqualTo(2);
        assertThat(verification.getLatestBlockHash()).isNotNull().hasSize(64);
        assertThat(verification.getStatusMessage()).containsIgnoringCase("Cryptographically Sound");
    }
}
