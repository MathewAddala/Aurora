package com.aurora.settlement.repository;

import com.aurora.settlement.model.Settlement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SettlementRepository extends JpaRepository<Settlement, Long> {
    List<Settlement> findAllByOrderByCompletedAtDesc();
    List<Settlement> findBySellerIdOrBuyerIdOrderByCompletedAtDesc(Long sellerId, Long buyerId);
    Optional<Settlement> findByTradeId(Long tradeId);
}
