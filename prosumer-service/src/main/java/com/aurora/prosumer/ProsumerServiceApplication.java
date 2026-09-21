package com.aurora.prosumer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class ProsumerServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProsumerServiceApplication.class, args);
        System.out.println("=================================================");
        System.out.println(" AURORA PROSUMER SERVICE STARTED ON 8081        ");
        System.out.println(" H2 Console: http://localhost:8081/h2-console    ");
        System.out.println("=================================================");
    }
}
