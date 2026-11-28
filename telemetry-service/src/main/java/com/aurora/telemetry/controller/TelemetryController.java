package com.aurora.telemetry.controller;

import com.aurora.telemetry.dto.GridAggregateDto;
import com.aurora.telemetry.dto.TelemetryDto;
import com.aurora.telemetry.service.TelemetryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/telemetry")
public class TelemetryController {

    private final TelemetryService telemetryService;

    public TelemetryController(TelemetryService telemetryService) {
        this.telemetryService = telemetryService;
    }

    @PostMapping("/readings")
    public ResponseEntity<TelemetryDto> ingestReading(@RequestBody TelemetryDto readingDto) {
        TelemetryDto saved = telemetryService.recordReading(
                readingDto.getProsumerId(),
                readingDto.getEnergyGenerated(),
                readingDto.getEnergyConsumed(),
                readingDto.getSolarIrradiance() != null ? readingDto.getSolarIrradiance() : 850.0
        );
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/prosumer/{prosumerId}/latest")
    public ResponseEntity<TelemetryDto> getLatestReading(@PathVariable("prosumerId") Long prosumerId) {
        TelemetryDto reading = telemetryService.getLatestReading(prosumerId);
        if (reading == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(reading);
    }

    @GetMapping("/prosumer/{prosumerId}/history")
    public ResponseEntity<List<TelemetryDto>> getHistory(@PathVariable("prosumerId") Long prosumerId) {
        return ResponseEntity.ok(telemetryService.getHistoryForProsumer(prosumerId));
    }

    @GetMapping("/recent")
    public ResponseEntity<List<TelemetryDto>> getRecentReadings() {
        return ResponseEntity.ok(telemetryService.getAllRecentReadings());
    }

    @GetMapping("/grid/aggregate")
    public ResponseEntity<GridAggregateDto> getGridAggregate() {
        return ResponseEntity.ok(telemetryService.getGridAggregate());
    }
}
