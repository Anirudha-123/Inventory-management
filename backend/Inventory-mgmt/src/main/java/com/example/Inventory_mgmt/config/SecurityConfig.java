//
//package com.example.Inventory_mgmt.config;
//
//import com.example.Inventory_mgmt.security.JwtFilter;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.web.SecurityFilterChain;
//import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
//
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder;
//
//import org.springframework.web.cors.CorsConfiguration;
//import org.springframework.web.cors.CorsConfigurationSource;
//import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
//
//import java.util.List;
//
//@Configuration
//public class SecurityConfig {
//
//    @Autowired
//    private JwtFilter jwtFilter;
//
//    @Bean
//    public PasswordEncoder passwordEncoder() {
//        return new BCryptPasswordEncoder();
//    }
//
//    @Bean
//    public SecurityFilterChain securityFilterChain(
//            HttpSecurity http) throws Exception {
//
//        http
//            .cors(cors -> {})
//
//            .csrf(csrf -> csrf.disable())
//
//            .authorizeHttpRequests(auth -> auth
//
//                .requestMatchers("/api/auth/**").permitAll()
//
//                .anyRequest().authenticated()
//            )
//
//            // ✅ Register JWT filter before Spring's default auth filter
//            .addFilterBefore(
//                jwtFilter,
//                UsernamePasswordAuthenticationFilter.class
//            );
//
//        return http.build();
//    }
//
//    @Bean
//    public CorsConfigurationSource corsConfigurationSource() {
//
//        CorsConfiguration configuration =
//                new CorsConfiguration();
//
//        configuration.setAllowedOrigins(
//                List.of("http://localhost:5173")
//        );
//
//        configuration.setAllowedMethods(
//                List.of(
//                        "GET",
//                        "POST",
//                        "PUT",
//                        "DELETE",
//                        "OPTIONS"
//                )
//        );
//
//        configuration.setAllowedHeaders(
//                List.of("*")
//        );
//
//        configuration.setAllowCredentials(true);
//
//        UrlBasedCorsConfigurationSource source =
//                new UrlBasedCorsConfigurationSource();
//
//        source.registerCorsConfiguration(
//                "/**",
//                configuration
//        );
//
//        return source;
//    }
//}


package com.example.Inventory_mgmt.config;

import com.example.Inventory_mgmt.security.JwtFilter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http

            .cors(cors -> {})

            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // =========================
                // PUBLIC APIs
                // =========================

                .requestMatchers(
                        "/api/auth/**"
                ).permitAll()

                // =========================
                // PRODUCTS
                // ADMIN + WAREHOUSE + PM
                // =========================

                .requestMatchers(
                        "/api/products/**"
                ).hasAnyRole(
                        "ADMIN",
                        "WAREHOUSE_STAFF",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // VENDORS
                // ADMIN + PURCHASE MANAGER
                // =========================

                .requestMatchers(
                        "/api/vendors/**"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // VIEW PURCHASE ORDERS
                // ALL LOGGED USERS
                // =========================

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/purchase-orders/**"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER",
                        "WAREHOUSE_STAFF"
                )

                // =========================
                // CREATE PURCHASE ORDER
                // =========================

                .requestMatchers(
                        HttpMethod.POST,
                        "/api/purchase-orders"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // UPDATE PURCHASE ORDER
                // =========================

                .requestMatchers(
                        HttpMethod.PUT,
                        "/api/purchase-orders/*"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // SEND PURCHASE ORDER
                // =========================

                .requestMatchers(
                        "/api/purchase-orders/*/send"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // ACCEPT / REJECT PO
                // =========================

                .requestMatchers(
                        "/api/purchase-orders/*/accept",
                        "/api/purchase-orders/*/reject"
                ).hasAnyRole(
                        "ADMIN",
                        "PURCHASE_MANAGER"
                )

                // =========================
                // RECEIVE PO
                // ONLY WAREHOUSE STAFF
                // =========================

                .requestMatchers(
                        "/api/purchase-orders/*/receive"
                ).hasRole(
                        "WAREHOUSE_STAFF"
                )

                // =========================
                // ALL OTHER APIs
                // =========================

                .anyRequest().authenticated()
            )

            // =========================
            // JWT FILTER
            // =========================

            .addFilterBefore(
                    jwtFilter,
                    UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // =========================
    // CORS CONFIG
    // =========================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "OPTIONS"
                )
        );

        configuration.setAllowedHeaders(
                List.of("*")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",
                configuration
        );

        return source;
    }
}