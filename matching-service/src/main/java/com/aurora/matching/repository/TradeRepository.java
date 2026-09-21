package com.aurora.matching.repository;

import com.aurora.matching.model.Trade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TradeRepository extends JpaRepository<Trade, Long> {
    List<Trade> findAllByOrderByMatchedAtDesc();
    List<Trade> findBySellerIdOrBuyerIdOrderByMatchedAtDesc(Long sellerId, Long buyerId);
}
