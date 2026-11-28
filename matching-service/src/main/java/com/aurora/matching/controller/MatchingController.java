package com.aurora.matching.controller;

import com.aurora.matching.dto.OrderBookDto;
import com.aurora.matching.dto.OrderDto;
import com.aurora.matching.dto.OrderRequest;
import com.aurora.matching.dto.TradeDto;
import com.aurora.matching.engine.DoubleAuctionMatchingEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/matching")
public class MatchingController {

    private final DoubleAuctionMatchingEngine matchingEngine;

    public MatchingController(DoubleAuctionMatchingEngine matchingEngine) {
        this.matchingEngine = matchingEngine;
    }

    @PostMapping("/orders")
    public ResponseEntity<OrderDto> placeOrder(@RequestBody OrderRequest request) {
        return ResponseEntity.ok(matchingEngine.placeOrder(request));
    }

    @GetMapping("/orders/open")
    public ResponseEntity<OrderBookDto> getOpenOrders() {
        return ResponseEntity.ok(matchingEngine.getOrderBook());
    }

    @GetMapping("/trades")
    public ResponseEntity<List<TradeDto>> getAllTrades() {
        return ResponseEntity.ok(matchingEngine.getAllTrades());
    }

    @GetMapping("/trades/prosumer/{prosumerId}")
    public ResponseEntity<List<TradeDto>> getProsumerTrades(@PathVariable("prosumerId") Long prosumerId) {
        return ResponseEntity.ok(matchingEngine.getTradesForProsumer(prosumerId));
    }

    @PostMapping("/match-now")
    public ResponseEntity<List<TradeDto>> triggerMatchingCycle() {
        return ResponseEntity.ok(matchingEngine.matchOrders());
    }
}
