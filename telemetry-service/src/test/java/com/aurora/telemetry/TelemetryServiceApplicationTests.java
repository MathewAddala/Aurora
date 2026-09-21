package com.aurora.telemetry;

import com.aurora.telemetry.dto.GridAggregateDto;
import com.aurora.telemetry.dto.TelemetryDto;
import com.aurora.telemetry.service.TelemetryService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class TelemetryServiceApplicationTests {

    @Autowired
    private TelemetryService telemetryService;

    @Test
    void testRecordReadingAndSurplusCalculation() {
        BigDecimal generated = BigDecimal.valueOf(15.500);
        BigDecimal consumed = BigDecimal.valueOf(5.200);

        TelemetryDto reading = telemetryService.recordReading(101L, generated, consumed, 900.0);

        assertNotNull(reading.getReadingId());
        assertEquals(BigDecimal.valueOf(10.300), reading.getNetSurplus());

        GridAggregateDto aggregate = telemetryService.getGridAggregate();
        assertNotNull(aggregate);
        assertTrue(aggregate.getActiveReportingNodes() > 0);
    }
}
