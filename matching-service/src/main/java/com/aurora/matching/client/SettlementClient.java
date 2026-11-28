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
        String[] candidateUrls = {
                "http://settlement-service:8084/api/settlement/execute",
                "http://api-gateway:8080/api/settlement/execute",
                "http://localhost:8084/api/settlement/execute"
        };
        Map<String, Object> request = Map.of(
                "tradeId", tradeId,
                "sellerId", sellerId,
                "buyerId", buyerId,
                "transferAmount", transferAmount
        );

        for (String url : candidateUrls) {
            try {
                ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);
                if (response.getStatusCode().is2xxSuccessful()) {
                    return true;
                }
            } catch (Exception ignored) {
                // Try next endpoint
            }
        }
        System.err.println("Warning: Settlement service notification failed across all candidate endpoints.");
        return false;
    }
}
