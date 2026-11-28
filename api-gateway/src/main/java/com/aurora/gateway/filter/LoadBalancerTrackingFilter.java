package com.aurora.gateway.filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.support.ServerWebExchangeUtils;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.net.URI;

@Component
public class LoadBalancerTrackingFilter implements GlobalFilter, Ordered {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        return chain.filter(exchange).then(Mono.fromRunnable(() -> {
            URI routedUri = exchange.getAttribute(ServerWebExchangeUtils.GATEWAY_REQUEST_URL_ATTR);
            if (routedUri != null) {
                int port = routedUri.getPort();
                if (port > 0) {
                    exchange.getResponse().getHeaders().set("X-Served-By-Port", String.valueOf(port));
                }
                exchange.getResponse().getHeaders().set("X-Served-By-Instance", routedUri.getHost() + ":" + (port > 0 ? port : 80));
            }
        }));
    }

    @Override
    public int getOrder() {
        // Run with LOWEST_PRECEDENCE to execute after the LoadBalancer filter resolves the target URI
        return Ordered.LOWEST_PRECEDENCE;
    }
}
