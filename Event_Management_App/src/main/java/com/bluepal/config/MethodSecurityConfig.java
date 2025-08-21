package com.bluepal.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@Configuration
@EnableMethodSecurity  // <-- Enables @PreAuthorize annotations
public class MethodSecurityConfig {
    // Empty class, just enables method-level security
}
