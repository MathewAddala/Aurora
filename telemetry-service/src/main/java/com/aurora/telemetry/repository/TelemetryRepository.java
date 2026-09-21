package com.aurora.telemetry.repository;

import com.aurora.telemetry.model.Telemetry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TelemetryRepository extends JpaRepository<Telemetry, Long> {

    List<Telemetry> findByProsumerIdOrderByRecordedAtDesc(Long prosumerId);

    Optional<Telemetry> findFirstByProsumerIdOrderByRecordedAtDesc(Long prosumerId);

    @Query("SELECT t FROM Telemetry t WHERE t.recordedAt = (SELECT MAX(t2.recordedAt) FROM Telemetry t2 WHERE t2.prosumerId = t.prosumerId)")
    List<Telemetry> findLatestReadingForAllProsumers();
}
