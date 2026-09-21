package com.aurora.matching.repository;

import com.aurora.matching.model.EnergyOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnergyOrderRepository extends JpaRepository<EnergyOrder, Long> {
    List<EnergyOrder> findByStatusOrderByCreatedAtAsc(String status);
    List<EnergyOrder> findByOrderTypeAndStatusOrderByPricePerKwhAsc(String orderType, String status); // For Asks (lowest first)
    List<EnergyOrder> findByOrderTypeAndStatusOrderByPricePerKwhDesc(String orderType, String status); // For Bids (highest first)
    List<EnergyOrder> findByOrderTypeAndStatusInOrderByPricePerKwhAsc(String orderType, List<String> statuses);
    List<EnergyOrder> findByOrderTypeAndStatusInOrderByPricePerKwhDesc(String orderType, List<String> statuses);
    List<EnergyOrder> findByProsumerIdOrderByCreatedAtDesc(Long prosumerId);
}
