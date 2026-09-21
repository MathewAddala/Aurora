package com.aurora.prosumer;

import com.aurora.prosumer.dto.AuthRequest;
import com.aurora.prosumer.dto.AuthResponse;
import com.aurora.prosumer.dto.RegisterRequest;
import com.aurora.prosumer.service.ProsumerService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProsumerServiceApplicationTests {

    @Autowired
    private ProsumerService prosumerService;

    @Test
    void testProsumerRegistrationAndLogin() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Test User");
        req.setEmail("test@aurora.io");
        req.setPassword("pass123");
        req.setGridNodeId("NODE-TEST-01");
        req.setRole("PROSUMER");
        req.setInitialBalance(BigDecimal.valueOf(100.00));

        AuthResponse regResponse = prosumerService.register(req);
        assertNotNull(regResponse.getToken());
        assertEquals("test@aurora.io", regResponse.getEmail());

        AuthRequest loginReq = new AuthRequest("test@aurora.io", "pass123");
        AuthResponse loginResponse = prosumerService.authenticate(loginReq);
        assertNotNull(loginResponse.getToken());
        assertEquals(regResponse.getProsumerId(), loginResponse.getProsumerId());
    }
}
