package com.aurora.settlement;

import com.aurora.settlement.dto.LedgerVerificationResult;
import com.aurora.settlement.dto.SettlementDto;
import com.aurora.settlement.dto.SettlementRequest;
import com.aurora.settlement.service.SettlementService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class SettlementLedgerTests {

    @Autowired
    private SettlementService settlementService;

    @Test
    void testSettlementExecutionAndCryptographicIntegrity() {
        SettlementRequest req = new SettlementRequest();
        req.setTradeId(888L);
        req.setSellerId(1L);
        req.setBuyerId(2L);
        req.setTransferAmount(BigDecimal.valueOf(14.75));

        SettlementDto settlement = settlementService.executeSettlement(req);
        assertNotNull(settlement.getSettlementId());
        assertNotNull(settlement.getCryptoHash());
        assertEquals("COMPLETED", settlement.getSettlementStatus());

        LedgerVerificationResult verification = settlementService.verifyLedgerIntegrity();
        assertTrue(verification.isValid());
        assertTrue(verification.getTotalBlocks() >= 2); // Genesis + at least 1 settlement block
        assertNotNull(verification.getLatestBlockHash());
    }
}
