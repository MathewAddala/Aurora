package com.aurora.telemetry;

import com.aurora.telemetry.dto.GridAggregateDto;
import com.aurora.telemetry.dto.TelemetryDto;
import com.aurora.telemetry.service.TelemetryService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class TelemetryServiceApplicationTests {

    @Autowired
    private TelemetryService telemetryService;

    @Test
    @DisplayName("Verify IoT smart meter telemetry ingestion, net surplus calculation, and grid aggregate metrics using AssertJ")
    void testRecordReadingAndSurplusCalculation() {
        BigDecimal generated = BigDecimal.valueOf(15.500);
        BigDecimal consumed = BigDecimal.valueOf(5.200);

        TelemetryDto reading = telemetryService.recordReading(101L, generated, consumed, 900.0);

        assertThat(reading).isNotNull();
        assertThat(reading.getReadingId()).isNotNull();
        assertThat(reading.getNetSurplus()).isEqualByComparingTo(BigDecimal.valueOf(10.300));

        GridAggregateDto aggregate = telemetryService.getGridAggregate();
        assertThat(aggregate).isNotNull();
        assertThat(aggregate.getActiveReportingNodes()).isGreaterThan(0);
        assertThat(aggregate.getGridStatus()).isNotBlank();
    }
}
