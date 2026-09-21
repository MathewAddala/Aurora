package com.aurora.settlement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class SettlementServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(SettlementServiceApplication.class, args);
        System.out.println("=================================================");
        System.out.println(" AURORA SETTLEMENT SERVICE STARTED ON 8084      ");
        System.out.println(" H2 Console: http://localhost:8084/h2-console    ");
        System.out.println("=================================================");
    }
}
