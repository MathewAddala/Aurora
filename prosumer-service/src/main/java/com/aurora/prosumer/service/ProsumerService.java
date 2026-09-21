package com.aurora.prosumer.service;

import com.aurora.prosumer.dto.AuthRequest;
import com.aurora.prosumer.dto.AuthResponse;
import com.aurora.prosumer.dto.ProsumerDto;
import com.aurora.prosumer.dto.RegisterRequest;
import com.aurora.prosumer.model.Prosumer;
import com.aurora.prosumer.repository.ProsumerRepository;
import com.aurora.prosumer.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProsumerService {

    private final ProsumerRepository prosumerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public ProsumerService(ProsumerRepository prosumerRepository,
                           PasswordEncoder passwordEncoder,
                           JwtUtil jwtUtil) {
        this.prosumerRepository = prosumerRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (prosumerRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + req.getEmail());
        }

        Prosumer prosumer = new Prosumer();
        prosumer.setName(req.getName());
        prosumer.setEmail(req.getEmail());
        prosumer.setPassword(passwordEncoder.encode(req.getPassword()));
        prosumer.setGridNodeId(req.getGridNodeId());
        prosumer.setRole(req.getRole() != null ? req.getRole() : "PROSUMER");
        prosumer.setWalletBalance(req.getInitialBalance() != null ? req.getInitialBalance() : BigDecimal.valueOf(500.00));
        prosumer.setSolarCapacityKw(req.getSolarCapacityKw() != null ? req.getSolarCapacityKw() : 5.0);
        prosumer.setBatteryStorageKwh(req.getBatteryStorageKwh() != null ? req.getBatteryStorageKwh() : 10.0);

        Prosumer saved = prosumerRepository.save(prosumer);
        String token = jwtUtil.generateToken(saved.getProsumerId(), saved.getEmail(), saved.getRole(), saved.getGridNodeId());

        return new AuthResponse(token, saved.getProsumerId(), saved.getName(), saved.getEmail(), saved.getGridNodeId(), saved.getRole(), saved.getWalletBalance());
    }

    public AuthResponse authenticate(AuthRequest req) {
        String identifier = req.getEmail().trim();
        Prosumer prosumer = prosumerRepository.findByEmailIgnoreCaseOrNameIgnoreCase(identifier, identifier)
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials: user '" + identifier + "' not found"));

        if (!passwordEncoder.matches(req.getPassword(), prosumer.getPassword())) {
            throw new IllegalArgumentException("Invalid password for user: " + identifier);
        }

        String token = jwtUtil.generateToken(prosumer.getProsumerId(), prosumer.getEmail(), prosumer.getRole(), prosumer.getGridNodeId());

        return new AuthResponse(token, prosumer.getProsumerId(), prosumer.getName(), prosumer.getEmail(), prosumer.getGridNodeId(), prosumer.getRole(), prosumer.getWalletBalance());
    }

    public List<ProsumerDto> getAllProsumers() {
        return prosumerRepository.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public ProsumerDto getProsumerById(Long id) {
        Prosumer prosumer = prosumerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Prosumer not found with ID: " + id));
        return toDto(prosumer);
    }

    public ProsumerDto getProsumerByEmail(String email) {
        Prosumer prosumer = prosumerRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Prosumer not found with email: " + email));
        return toDto(prosumer);
    }

    @Transactional
    public ProsumerDto updateProsumer(Long id, ProsumerDto dto) {
        Prosumer prosumer = prosumerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Prosumer not found with ID: " + id));

        if (dto.getName() != null) prosumer.setName(dto.getName());
        if (dto.getGridNodeId() != null) prosumer.setGridNodeId(dto.getGridNodeId());
        if (dto.getSolarCapacityKw() != null) prosumer.setSolarCapacityKw(dto.getSolarCapacityKw());
        if (dto.getBatteryStorageKwh() != null) prosumer.setBatteryStorageKwh(dto.getBatteryStorageKwh());

        Prosumer updated = prosumerRepository.save(prosumer);
        return toDto(updated);
    }

    @Transactional
    public ProsumerDto creditWallet(Long id, BigDecimal amount) {
        Prosumer prosumer = prosumerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Prosumer not found: " + id));
        prosumer.setWalletBalance(prosumer.getWalletBalance().add(amount));
        return toDto(prosumerRepository.save(prosumer));
    }

    @Transactional
    public ProsumerDto debitWallet(Long id, BigDecimal amount) {
        Prosumer prosumer = prosumerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Prosumer not found: " + id));
        if (prosumer.getWalletBalance().compareTo(amount) < 0) {
            throw new IllegalStateException("Insufficient balance in prosumer wallet: " + prosumer.getWalletBalance());
        }
        prosumer.setWalletBalance(prosumer.getWalletBalance().subtract(amount));
        return toDto(prosumerRepository.save(prosumer));
    }

    public ProsumerDto toDto(Prosumer p) {
        ProsumerDto dto = new ProsumerDto();
        dto.setProsumerId(p.getProsumerId());
        dto.setName(p.getName());
        dto.setEmail(p.getEmail());
        dto.setGridNodeId(p.getGridNodeId());
        dto.setRole(p.getRole());
        dto.setWalletBalance(p.getWalletBalance());
        dto.setSolarCapacityKw(p.getSolarCapacityKw());
        dto.setBatteryStorageKwh(p.getBatteryStorageKwh());
        dto.setCreatedAt(p.getCreatedAt());
        return dto;
    }
}
