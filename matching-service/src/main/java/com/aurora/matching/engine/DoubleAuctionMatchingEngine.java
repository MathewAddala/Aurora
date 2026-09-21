package com.aurora.matching.engine;

import com.aurora.matching.client.SettlementClient;
import com.aurora.matching.dto.OrderBookDto;
import com.aurora.matching.dto.OrderDto;
import com.aurora.matching.dto.OrderRequest;
import com.aurora.matching.dto.TradeDto;
import com.aurora.matching.model.EnergyOrder;
import com.aurora.matching.model.Trade;
import com.aurora.matching.repository.EnergyOrderRepository;
import com.aurora.matching.repository.TradeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DoubleAuctionMatchingEngine implements CommandLineRunner {

    private final EnergyOrderRepository orderRepository;
    private final TradeRepository tradeRepository;
    private final SettlementClient settlementClient;

    public DoubleAuctionMatchingEngine(EnergyOrderRepository orderRepository,
                                       TradeRepository tradeRepository,
                                       SettlementClient settlementClient) {
        this.orderRepository = orderRepository;
        this.tradeRepository = tradeRepository;
        this.settlementClient = settlementClient;
    }

    @Override
    public void run(String... args) {
        if (orderRepository.count() == 0) {
            System.out.println("--> Seeding Initial Aurora Energy Orders for Sasank (Seller) and Vijay (Buyer)...");
            // Sasank (Prosumer ID 2) posts Sell Surplus
            createOrderInternal(2L, "SELL_SURPLUS", BigDecimal.valueOf(11.0), BigDecimal.valueOf(0.1400));

            // Vijay (Consumer ID 3) posts Buy Demand
            createOrderInternal(3L, "BUY_DEMAND", BigDecimal.valueOf(10.0), BigDecimal.valueOf(0.1600));

            // Run initial matching cycle
            matchOrders();
        }
    }

    @Transactional
    public OrderDto placeOrder(OrderRequest request) {
        EnergyOrder order = createOrderInternal(
                request.getProsumerId(),
                request.getOrderType(),
                request.getEnergyAmount(),
                request.getPricePerKwh()
        );

        // Run matching cycle
        matchOrders();

        return toOrderDto(orderRepository.findById(order.getOrderId()).orElse(order));
    }

    private EnergyOrder createOrderInternal(Long prosumerId, String type, BigDecimal amount, BigDecimal price) {
        EnergyOrder order = new EnergyOrder(prosumerId, type, amount, price);
        return orderRepository.save(order);
    }

    @Transactional
    public List<TradeDto> matchOrders() {
        List<TradeDto> executedTrades = new ArrayList<>();

        // Fetch active Asks sorted lowest price first
        List<EnergyOrder> asks = orderRepository.findByOrderTypeAndStatusOrderByPricePerKwhAsc("SELL_SURPLUS", "OPEN");
        asks.addAll(orderRepository.findByOrderTypeAndStatusOrderByPricePerKwhAsc("SELL_SURPLUS", "PARTIALLY_FILLED"));

        // Fetch active Bids sorted highest price first
        List<EnergyOrder> bids = orderRepository.findByOrderTypeAndStatusOrderByPricePerKwhDesc("BUY_DEMAND", "OPEN");
        bids.addAll(orderRepository.findByOrderTypeAndStatusOrderByPricePerKwhDesc("BUY_DEMAND", "PARTIALLY_FILLED"));

        int askIdx = 0;
        int bidIdx = 0;

        while (askIdx < asks.size() && bidIdx < bids.size()) {
            EnergyOrder ask = asks.get(askIdx);
            EnergyOrder bid = bids.get(bidIdx);

            // Cannot trade with oneself
            if (ask.getProsumerId().equals(bid.getProsumerId())) {
                askIdx++;
                continue;
            }

            // Check if Buyer is willing to pay at least Seller's ask price
            if (bid.getPricePerKwh().compareTo(ask.getPricePerKwh()) >= 0) {
                // Determine Uniform Midpoint Clearing Price
                BigDecimal clearingPrice = bid.getPricePerKwh().add(ask.getPricePerKwh())
                        .divide(BigDecimal.valueOf(2), 4, RoundingMode.HALF_UP);

                // Trade volume is the minimum of remaining capacities
                BigDecimal matchVolume = ask.getRemainingAmount().min(bid.getRemainingAmount());

                // Update Ask Order
                BigDecimal newAskRemaining = ask.getRemainingAmount().subtract(matchVolume);
                ask.setRemainingAmount(newAskRemaining);
                ask.setStatus(newAskRemaining.compareTo(BigDecimal.ZERO) == 0 ? "FILLED" : "PARTIALLY_FILLED");
                orderRepository.save(ask);

                // Update Bid Order
                BigDecimal newBidRemaining = bid.getRemainingAmount().subtract(matchVolume);
                bid.setRemainingAmount(newBidRemaining);
                bid.setStatus(newBidRemaining.compareTo(BigDecimal.ZERO) == 0 ? "FILLED" : "PARTIALLY_FILLED");
                orderRepository.save(bid);

                // Create Trade Record
                Trade trade = new Trade(
                        ask.getProsumerId(),
                        bid.getProsumerId(),
                        ask.getOrderId(),
                        bid.getOrderId(),
                        matchVolume,
                        clearingPrice
                );
                trade.setTradeStatus("MATCHED");
                trade.setMatchedAt(LocalDateTime.now());
                Trade savedTrade = tradeRepository.save(trade);

                // Notify Settlement Service to update micro-ledger
                BigDecimal transferAmount = matchVolume.multiply(clearingPrice).setScale(2, RoundingMode.HALF_UP);
                boolean settled = settlementClient.triggerSettlement(
                        savedTrade.getTradeId(),
                        savedTrade.getSellerId(),
                        savedTrade.getBuyerId(),
                        transferAmount
                );

                if (settled) {
                    savedTrade.setTradeStatus("SETTLED");
                    savedTrade = tradeRepository.save(savedTrade);
                }

                executedTrades.add(toTradeDto(savedTrade));

                // Advance pointers if filled
                if ("FILLED".equals(ask.getStatus())) askIdx++;
                if ("FILLED".equals(bid.getStatus())) bidIdx++;

            } else {
                // Bid price is lower than Ask price; no more matches possible in this cycle
                break;
            }
        }

        return executedTrades;
    }

    public OrderBookDto getOrderBook() {
        List<String> activeStatuses = List.of("OPEN", "PARTIALLY_FILLED");
        List<OrderDto> sellOrders = orderRepository.findByOrderTypeAndStatusInOrderByPricePerKwhAsc("SELL_SURPLUS", activeStatuses).stream()
                .filter(o -> o.getRemainingAmount().compareTo(BigDecimal.ZERO) > 0)
                .map(this::toOrderDto)
                .collect(Collectors.toList());

        List<OrderDto> buyOrders = orderRepository.findByOrderTypeAndStatusInOrderByPricePerKwhDesc("BUY_DEMAND", activeStatuses).stream()
                .filter(o -> o.getRemainingAmount().compareTo(BigDecimal.ZERO) > 0)
                .map(this::toOrderDto)
                .collect(Collectors.toList());

        return new OrderBookDto(sellOrders, buyOrders);
    }

    public List<TradeDto> getAllTrades() {
        return tradeRepository.findAllByOrderByMatchedAtDesc().stream()
                .map(this::toTradeDto)
                .collect(Collectors.toList());
    }

    public List<TradeDto> getTradesForProsumer(Long prosumerId) {
        return tradeRepository.findBySellerIdOrBuyerIdOrderByMatchedAtDesc(prosumerId, prosumerId).stream()
                .map(this::toTradeDto)
                .collect(Collectors.toList());
    }

    public OrderDto toOrderDto(EnergyOrder o) {
        OrderDto dto = new OrderDto();
        dto.setOrderId(o.getOrderId());
        dto.setProsumerId(o.getProsumerId());
        dto.setOrderType(o.getOrderType());
        dto.setEnergyAmount(o.getEnergyAmount());
        dto.setRemainingAmount(o.getRemainingAmount());
        dto.setPricePerKwh(o.getPricePerKwh());
        dto.setStatus(o.getStatus());
        dto.setCreatedAt(o.getCreatedAt());
        return dto;
    }

    public TradeDto toTradeDto(Trade t) {
        TradeDto dto = new TradeDto();
        dto.setTradeId(t.getTradeId());
        dto.setSellerId(t.getSellerId());
        dto.setBuyerId(t.getBuyerId());
        dto.setSellOrderId(t.getSellOrderId());
        dto.setBuyOrderId(t.getBuyOrderId());
        dto.setEnergyAmount(t.getEnergyAmount());
        dto.setClearingPrice(t.getClearingPrice());
        dto.setTotalCost(t.getTotalCost());
        dto.setTradeStatus(t.getTradeStatus());
        dto.setMatchedAt(t.getMatchedAt());
        return dto;
    }
}
