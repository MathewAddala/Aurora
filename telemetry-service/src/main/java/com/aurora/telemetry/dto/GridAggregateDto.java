package com.aurora.telemetry.dto;

import java.math.BigDecimal;

public class GridAggregateDto {
    private BigDecimal totalGenerationKwh;
    private BigDecimal totalConsumptionKwh;
    private BigDecimal netGridBalanceKwh;
    private int activeReportingNodes;
    private double averageSolarIrradiance;
    private String gridStatus; // SURPLUS, DEFICIT, BALANCED

    public GridAggregateDto() {}

    public GridAggregateDto(BigDecimal totalGenerationKwh, BigDecimal totalConsumptionKwh, BigDecimal netGridBalanceKwh, int activeReportingNodes, double averageSolarIrradiance, String gridStatus) {
        this.totalGenerationKwh = totalGenerationKwh;
        this.totalConsumptionKwh = totalConsumptionKwh;
        this.netGridBalanceKwh = netGridBalanceKwh;
        this.activeReportingNodes = activeReportingNodes;
        this.averageSolarIrradiance = averageSolarIrradiance;
        this.gridStatus = gridStatus;
    }

    public BigDecimal getTotalGenerationKwh() {
        return totalGenerationKwh;
    }

    public void setTotalGenerationKwh(BigDecimal totalGenerationKwh) {
        this.totalGenerationKwh = totalGenerationKwh;
    }

    public BigDecimal getTotalConsumptionKwh() {
        return totalConsumptionKwh;
    }

    public void setTotalConsumptionKwh(BigDecimal totalConsumptionKwh) {
        this.totalConsumptionKwh = totalConsumptionKwh;
    }

    public BigDecimal getNetGridBalanceKwh() {
        return netGridBalanceKwh;
    }

    public void setNetGridBalanceKwh(BigDecimal netGridBalanceKwh) {
        this.netGridBalanceKwh = netGridBalanceKwh;
    }

    public int getActiveReportingNodes() {
        return activeReportingNodes;
    }

    public void setActiveReportingNodes(int activeReportingNodes) {
        this.activeReportingNodes = activeReportingNodes;
    }

    public double getAverageSolarIrradiance() {
        return averageSolarIrradiance;
    }

    public void setAverageSolarIrradiance(double averageSolarIrradiance) {
        this.averageSolarIrradiance = averageSolarIrradiance;
    }

    public String getGridStatus() {
        return gridStatus;
    }

    public void setGridStatus(String gridStatus) {
        this.gridStatus = gridStatus;
    }
}
