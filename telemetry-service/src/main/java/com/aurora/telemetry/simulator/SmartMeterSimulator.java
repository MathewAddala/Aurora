package com.aurora.telemetry.simulator;

import com.aurora.telemetry.service.TelemetryService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Component
public class SmartMeterSimulator implements CommandLineRunner {

    private final TelemetryService telemetryService;
    private final com.aurora.telemetry.repository.TelemetryRepository telemetryRepository;

    public SmartMeterSimulator(TelemetryService telemetryService,
                               com.aurora.telemetry.repository.TelemetryRepository telemetryRepository) {
        this.telemetryService = telemetryService;
        this.telemetryRepository = telemetryRepository;
    }

    @Override
    public void run(String... args) {
        if (telemetryRepository.count() == 0) {
            System.out.println("--> Initializing Baseline Smart Meter Telemetry for Sasank & Vijay...");
            // Sasank (Prosumer ID 2): Rooftop Solar Generation with Net Surplus
            generateReadingForProsumer(2L, 14.500, 3.200, 890.0);

            // Vijay (Consumer ID 3): Household/EV Demand with Grid Draw
            generateReadingForProsumer(3L, 0.000, 10.400, 820.0);
            
            System.out.println("--> Baseline telemetry ingested into database.");
        }
    }

    private void generateReadingForProsumer(Long prosumerId, double generated, double consumed, double irradiance) {
        telemetryService.recordReading(
                prosumerId,
                BigDecimal.valueOf(generated).setScale(3, RoundingMode.HALF_UP),
                BigDecimal.valueOf(consumed).setScale(3, RoundingMode.HALF_UP),
                Math.round(irradiance * 10.0) / 10.0
        );
    }
}
