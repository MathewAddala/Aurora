package com.aurora.matching.dto;

import java.util.List;

public class OrderBookDto {
    private List<OrderDto> sellOrders; // Asks (sorted by price ascending)
    private List<OrderDto> buyOrders;  // Bids (sorted by price descending)

    public OrderBookDto() {}

    public OrderBookDto(List<OrderDto> sellOrders, List<OrderDto> buyOrders) {
        this.sellOrders = sellOrders;
        this.buyOrders = buyOrders;
    }

    public List<OrderDto> getSellOrders() {
        return sellOrders;
    }

    public void setSellOrders(List<OrderDto> sellOrders) {
        this.sellOrders = sellOrders;
    }

    public List<OrderDto> getBuyOrders() {
        return buyOrders;
    }

    public void setBuyOrders(List<OrderDto> buyOrders) {
        this.buyOrders = buyOrders;
    }
}
