package com.aurora.prosumer.config;

import com.aurora.prosumer.dto.RegisterRequest;
import com.aurora.prosumer.repository.ProsumerRepository;
import com.aurora.prosumer.service.ProsumerService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProsumerService prosumerService;
    private final ProsumerRepository prosumerRepository;

    public DataInitializer(ProsumerService prosumerService, ProsumerRepository prosumerRepository) {
        this.prosumerService = prosumerService;
        this.prosumerRepository = prosumerRepository;
    }

    @Override
    public void run(String... args) {
        if (prosumerRepository.count() == 0) {
            System.out.println("--> Seeding Initial Aurora Microgrid Users with password 'aaaa1234'...");

            // 1. Mathew - Grid Operator (Substation Administrator)
            RegisterRequest mathew = new RegisterRequest();
            mathew.setName("Mathew");
            mathew.setEmail("mathew@aurora.io");
            mathew.setPassword("aaaa1234");
            mathew.setGridNodeId("NODE-SUBSTATION-00");
            mathew.setRole("GRID_OPERATOR");
            mathew.setInitialBalance(BigDecimal.valueOf(25000.00));
            mathew.setSolarCapacityKw(50.0);
            mathew.setBatteryStorageKwh(100.0);
            prosumerService.register(mathew);

            // 2. Sasank - Solar Prosumer (Surplus Seller)
            RegisterRequest sasank = new RegisterRequest();
            sasank.setName("Sasank");
            sasank.setEmail("sasank@aurora.io");
            sasank.setPassword("aaaa1234");
            sasank.setGridNodeId("NODE-SOLAR-01");
            sasank.setRole("PROSUMER");
            sasank.setInitialBalance(BigDecimal.valueOf(1000.00));
            sasank.setSolarCapacityKw(15.0);
            sasank.setBatteryStorageKwh(20.0);
            prosumerService.register(sasank);

            // 3. Vijay - Consumer (Energy Buyer)
            RegisterRequest vijay = new RegisterRequest();
            vijay.setName("Vijay");
            vijay.setEmail("vijay@aurora.io");
            vijay.setPassword("aaaa1234");
            vijay.setGridNodeId("NODE-DEMAND-02");
            vijay.setRole("CONSUMER");
            vijay.setInitialBalance(BigDecimal.valueOf(1500.00));
            vijay.setSolarCapacityKw(0.0);
            vijay.setBatteryStorageKwh(0.0);
            prosumerService.register(vijay);

            System.out.println("--> Initial users [Mathew, Sasank, Vijay] initialized successfully in database!");
        }
    }
}
