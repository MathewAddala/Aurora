package com.aurora.matching;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class MatchingServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(MatchingServiceApplication.class, args);
        System.out.println("=================================================");
        System.out.println(" AURORA MATCHING SERVICE STARTED ON 8083        ");
        System.out.println(" H2 Console: http://localhost:8083/h2-console    ");
        System.out.println("=================================================");
    }
}
