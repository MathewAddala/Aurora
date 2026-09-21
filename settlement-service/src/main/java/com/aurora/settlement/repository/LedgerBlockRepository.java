package com.aurora.settlement.repository;

import com.aurora.settlement.model.LedgerBlock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LedgerBlockRepository extends JpaRepository<LedgerBlock, Long> {
    List<LedgerBlock> findAllByOrderByBlockIndexAsc();
    Optional<LedgerBlock> findTopByOrderByBlockIndexDesc();
    Optional<LedgerBlock> findBySettlementId(Long settlementId);
}
