package com.aurora.telemetry.service;

import com.aurora.telemetry.dto.GridAggregateDto;
import com.aurora.telemetry.dto.TelemetryDto;
import com.aurora.telemetry.model.Telemetry;
import com.aurora.telemetry.repository.TelemetryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TelemetryService {

    private final TelemetryRepository telemetryRepository;

    public TelemetryService(TelemetryRepository telemetryRepository) {
        this.telemetryRepository = telemetryRepository;
    }

    @Transactional
    public TelemetryDto recordReading(Long prosumerId, BigDecimal generated, BigDecimal consumed, Double irradiance) {
        Telemetry telemetry = new Telemetry(prosumerId, generated, consumed, irradiance);
        telemetry.setRecordedAt(LocalDateTime.now());
        Telemetry saved = telemetryRepository.save(telemetry);
        return toDto(saved);
    }

    public List<TelemetryDto> getHistoryForProsumer(Long prosumerId) {
        return telemetryRepository.findByProsumerIdOrderByRecordedAtDesc(prosumerId).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public TelemetryDto getLatestReading(Long prosumerId) {
        return telemetryRepository.findFirstByProsumerIdOrderByRecordedAtDesc(prosumerId)
                .map(this::toDto)
                .orElse(null);
    }

    public List<TelemetryDto> getAllRecentReadings() {
        return telemetryRepository.findAll().stream()
                .filter(t -> t != null && t.getRecordedAt() != null)
                .sorted((a, b) -> b.getRecordedAt().compareTo(a.getRecordedAt()))
                .limit(50)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public GridAggregateDto getGridAggregate() {
        List<Telemetry> allLatest = telemetryRepository.findAll();
        if (allLatest.isEmpty()) {
            return new GridAggregateDto(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, 0, 800.0, "BALANCED");
        }

        BigDecimal totalGen = BigDecimal.ZERO;
        BigDecimal totalCon = BigDecimal.ZERO;
        double sumIrradiance = 0;
        int count = 0;

        // Group by prosumer and take the most recent reading
        var grouped = allLatest.stream().collect(Collectors.groupingBy(Telemetry::getProsumerId));
        for (var entry : grouped.entrySet()) {
            Telemetry latest = entry.getValue().stream()
                    .max((a, b) -> a.getRecordedAt().compareTo(b.getRecordedAt()))
                    .orElse(null);
            if (latest != null) {
                totalGen = totalGen.add(latest.getEnergyGenerated());
                totalCon = totalCon.add(latest.getEnergyConsumed());
                sumIrradiance += (latest.getSolarIrradiance() != null ? latest.getSolarIrradiance() : 800.0);
                count++;
            }
        }

        BigDecimal netBalance = totalGen.subtract(totalCon).setScale(3, RoundingMode.HALF_UP);
        double avgIrradiance = count > 0 ? (sumIrradiance / count) : 800.0;
        String status = netBalance.compareTo(BigDecimal.ZERO) > 0 ? "SURPLUS" :
                netBalance.compareTo(BigDecimal.ZERO) < 0 ? "DEFICIT" : "BALANCED";

        return new GridAggregateDto(
                totalGen.setScale(3, RoundingMode.HALF_UP),
                totalCon.setScale(3, RoundingMode.HALF_UP),
                netBalance,
                count,
                Math.round(avgIrradiance * 10.0) / 10.0,
                status
        );
    }

    public TelemetryDto toDto(Telemetry t) {
        if (t == null) return null;
        TelemetryDto dto = new TelemetryDto();
        dto.setReadingId(t.getReadingId());
        dto.setProsumerId(t.getProsumerId());
        dto.setEnergyGenerated(t.getEnergyGenerated());
        dto.setEnergyConsumed(t.getEnergyConsumed());
        BigDecimal net = t.getNetSurplus();
        if (net == null && t.getEnergyGenerated() != null && t.getEnergyConsumed() != null) {
            net = t.getEnergyGenerated().subtract(t.getEnergyConsumed());
        }
        dto.setNetSurplus(net);
        dto.setSolarIrradiance(t.getSolarIrradiance() != null ? t.getSolarIrradiance() : 850.0);
        dto.setRecordedAt(t.getRecordedAt());
        return dto;
    }
}
