package com.aurora.matching.client;

import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.Map;

@Component
public class SettlementClient {

    private final RestTemplate restTemplate;

    public SettlementClient(RestTemplateBuilder builder) {
        this.restTemplate = builder.build();
    }

    public boolean triggerSettlement(Long tradeId, Long sellerId, Long buyerId, BigDecimal transferAmount) {
        try {
            String settlementUrl = "http://localhost:8084/api/settlement/execute";
            Map<String, Object> request = Map.of(
                    "tradeId", tradeId,
                    "sellerId", sellerId,
                    "buyerId", buyerId,
                    "transferAmount", transferAmount
            );

            ResponseEntity<Map> response = restTemplate.postForEntity(settlementUrl, request, Map.class);
            return response.getStatusCode().is2xxSuccessful();
        } catch (Exception e) {
            System.err.println("Warning: Settlement service notification failed (Settlement Service may be offline or starting): " + e.getMessage());
            return false;
        }
    }
}
