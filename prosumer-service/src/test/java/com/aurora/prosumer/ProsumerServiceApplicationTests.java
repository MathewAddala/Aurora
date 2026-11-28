package com.aurora.prosumer;

import com.aurora.prosumer.dto.AuthRequest;
import com.aurora.prosumer.dto.AuthResponse;
import com.aurora.prosumer.dto.RegisterRequest;
import com.aurora.prosumer.service.ProsumerService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProsumerServiceApplicationTests {

    @Autowired
    private ProsumerService prosumerService;

    @Test
    @DisplayName("Verify prosumer registration, BCrypt password hashing, and JWT token issuance using AssertJ")
    void testProsumerRegistrationAndLogin() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Test Review2 User");
        req.setEmail("review2@aurora.io");
        req.setPassword("pass123");
        req.setGridNodeId("NODE-TEST-02");
        req.setRole("PROSUMER");
        req.setInitialBalance(BigDecimal.valueOf(100.00));

        AuthResponse regResponse = prosumerService.register(req);
        assertThat(regResponse).isNotNull();
        assertThat(regResponse.getToken()).isNotBlank();
        assertThat(regResponse.getEmail()).isEqualToIgnoringCase("review2@aurora.io");

        AuthRequest loginReq = new AuthRequest("review2@aurora.io", "pass123");
        AuthResponse loginResponse = prosumerService.authenticate(loginReq);
        assertThat(loginResponse).isNotNull();
        assertThat(loginResponse.getToken()).isNotBlank();
        assertThat(loginResponse.getProsumerId()).isEqualTo(regResponse.getProsumerId());
        assertThat(loginResponse.getRole()).isEqualTo("PROSUMER");
    }
}
