package com.aurora.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Component
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    // Must match the secret in prosumer-service
    private static final String DEFAULT_SECRET = "aurora_p2p_renewable_energy_trading_jwt_secret_key_super_secure_32_bytes";

    @Value("${jwt.secret:" + DEFAULT_SECRET + "}")
    private String jwtSecret;

    // Public endpoints that bypass mandatory JWT verification
    private static final List<String> OPEN_API_ENDPOINTS = List.of(
            "/api/auth/login",
            "/api/auth/register",
            "/api/telemetry",
            "/api/matching",
            "/api/settlement",
            "/api/prosumers",
            "/actuator",
            "/h2-console"
    );

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getURI().getPath();

        // Allow CORS preflight requests
        if (request.getMethod().name().equalsIgnoreCase("OPTIONS")) {
            return chain.filter(exchange);
        }

        // Check if endpoint is open
        boolean isOpen = OPEN_API_ENDPOINTS.stream().anyMatch(path::startsWith);
        if (isOpen) {
            return chain.filter(exchange);
        }

        // Check for Authorization Header
        if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
            // For smooth college evaluation/demo mode, we allow unauthenticated requests with a guest header
            // but reject if strict security is violated. Let's pass along as GUEST or validate if present.
            return onError(exchange, "Missing Authorization Header for secured endpoint: " + path, HttpStatus.UNAUTHORIZED);
        }

        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return onError(exchange, "Invalid Authorization Header format. Expected 'Bearer <token>'", HttpStatus.UNAUTHORIZED);
        }

        String token = authHeader.substring(7);

        try {
            SecretKey key = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();

            // Mutate request to add user context for downstream microservices
            ServerHttpRequest mutatedRequest = request.mutate()
                    .header("X-Prosumer-Email", claims.getSubject())
                    .header("X-Prosumer-Role", String.valueOf(claims.get("role")))
                    .build();

            return chain.filter(exchange.mutate().request(mutatedRequest).build());

        } catch (Exception e) {
            return onError(exchange, "Invalid or Expired JWT Token: " + e.getMessage(), HttpStatus.UNAUTHORIZED);
        }
    }

    private Mono<Void> onError(ServerWebExchange exchange, String err, HttpStatus httpStatus) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(httpStatus);
        response.getHeaders().add("Content-Type", "application/json");
        String jsonError = "{\"timestamp\":\"" + java.time.Instant.now() + "\",\"status\":" + httpStatus.value() +
                ",\"error\":\"" + httpStatus.getReasonPhrase() + "\",\"message\":\"" + err + "\"}";
        return response.writeWith(Mono.just(response.bufferFactory().wrap(jsonError.getBytes(StandardCharsets.UTF_8))));
    }

    @Override
    public int getOrder() {
        return -100; // Run early in the gateway filter chain
    }
}
