package com.aurora.prosumer.controller;

import com.aurora.prosumer.dto.ProsumerDto;
import com.aurora.prosumer.service.ProsumerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/prosumers")
public class ProsumerController {

    private final ProsumerService prosumerService;

    public ProsumerController(ProsumerService prosumerService) {
        this.prosumerService = prosumerService;
    }

    @GetMapping
    public ResponseEntity<List<ProsumerDto>> getAllProsumers() {
        return ResponseEntity.ok(prosumerService.getAllProsumers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProsumerDto> getProsumerById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(prosumerService.getProsumerById(id));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<ProsumerDto> getProsumerByEmail(@PathVariable("email") String email) {
        return ResponseEntity.ok(prosumerService.getProsumerByEmail(email));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProsumerDto> updateProsumer(@PathVariable("id") Long id, @RequestBody ProsumerDto dto) {
        return ResponseEntity.ok(prosumerService.updateProsumer(id, dto));
    }

    @PostMapping("/{id}/wallet/credit")
    public ResponseEntity<ProsumerDto> creditWallet(@PathVariable("id") Long id, @RequestBody Map<String, BigDecimal> payload) {
        BigDecimal amount = payload.get("amount");
        return ResponseEntity.ok(prosumerService.creditWallet(id, amount));
    }

    @PostMapping("/{id}/wallet/debit")
    public ResponseEntity<ProsumerDto> debitWallet(@PathVariable("id") Long id, @RequestBody Map<String, BigDecimal> payload) {
        BigDecimal amount = payload.get("amount");
        return ResponseEntity.ok(prosumerService.debitWallet(id, amount));
    }
}
