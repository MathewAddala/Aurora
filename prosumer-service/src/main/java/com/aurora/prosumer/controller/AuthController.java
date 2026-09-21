package com.aurora.prosumer.controller;

import com.aurora.prosumer.dto.AuthRequest;
import com.aurora.prosumer.dto.AuthResponse;
import com.aurora.prosumer.dto.RegisterRequest;
import com.aurora.prosumer.service.ProsumerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final ProsumerService prosumerService;

    public AuthController(ProsumerService prosumerService) {
        this.prosumerService = prosumerService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(prosumerService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(prosumerService.authenticate(request));
    }
}
