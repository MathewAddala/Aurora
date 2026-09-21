package com.aurora.telemetry;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class TelemetryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(TelemetryServiceApplication.class, args);
        System.out.println("=================================================");
        System.out.println(" AURORA TELEMETRY SERVICE STARTED ON 8082       ");
        System.out.println(" H2 Console: http://localhost:8082/h2-console    ");
        System.out.println("=================================================");
    }
}
