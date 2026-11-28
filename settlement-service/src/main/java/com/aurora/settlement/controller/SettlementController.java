package com.aurora.settlement.controller;

import com.aurora.settlement.dto.LedgerBlockDto;
import com.aurora.settlement.dto.LedgerVerificationResult;
import com.aurora.settlement.dto.SettlementDto;
import com.aurora.settlement.dto.SettlementRequest;
import com.aurora.settlement.service.SettlementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/settlement")
public class SettlementController {

    private final SettlementService settlementService;

    public SettlementController(SettlementService settlementService) {
        this.settlementService = settlementService;
    }

    @PostMapping("/execute")
    public ResponseEntity<SettlementDto> executeSettlement(@RequestBody SettlementRequest request) {
        return ResponseEntity.ok(settlementService.executeSettlement(request));
    }

    @GetMapping
    public ResponseEntity<List<SettlementDto>> getAllSettlements() {
        return ResponseEntity.ok(settlementService.getAllSettlements());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SettlementDto> getSettlementById(@PathVariable("id") Long id) {
        return settlementService.getSettlementById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/ledger/blocks")
    public ResponseEntity<List<LedgerBlockDto>> getLedgerBlocks() {
        return ResponseEntity.ok(settlementService.getLedgerBlocks());
    }

    @GetMapping("/ledger/verify")
    public ResponseEntity<LedgerVerificationResult> verifyLedger() {
        return ResponseEntity.ok(settlementService.verifyLedgerIntegrity());
    }
}
