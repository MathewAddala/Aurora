package com.aurora.prosumer.repository;

import com.aurora.prosumer.model.Prosumer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProsumerRepository extends JpaRepository<Prosumer, Long> {
    Optional<Prosumer> findByEmail(String email);
    Optional<Prosumer> findByEmailIgnoreCaseOrNameIgnoreCase(String email, String name);
    boolean existsByEmail(String email);
}
