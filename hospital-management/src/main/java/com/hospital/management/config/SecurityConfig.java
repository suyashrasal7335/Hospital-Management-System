
package com.hospital.management.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import java.util.List;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
public CorsConfigurationSource corsConfigurationSource() {

    CorsConfiguration configuration = new CorsConfiguration();

    configuration.setAllowedOrigins(List.of("http://localhost:5173"));

    configuration.setAllowedMethods(
        List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
    );

    configuration.setAllowedHeaders(
        List.of("Authorization", "Content-Type", "Accept")
    );

    configuration.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source =
        new UrlBasedCorsConfigurationSource();

    source.registerCorsConfiguration("/**", configuration);

    return source;
}

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
    .cors(cors -> cors.configurationSource(corsConfigurationSource()))
    .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Public APIs
                .requestMatchers(
                    "/api/auth/login",
                    "/swagger-ui/**",
                    "/v3/api-docs/**",
                    "/swagger-ui.html"
                ).permitAll()

                // Patient APIs
                .requestMatchers(HttpMethod.GET, "/api/patients/**")
                    .hasAnyRole("ADMIN", "DOCTOR", "RECEPTIONIST")

                .requestMatchers(HttpMethod.POST, "/api/patients/**")
                    .hasAnyRole("ADMIN", "RECEPTIONIST")

                .requestMatchers(HttpMethod.PUT, "/api/patients/**")
                    .hasAnyRole("ADMIN", "RECEPTIONIST")

                .requestMatchers(HttpMethod.DELETE, "/api/patients/**")
                    .hasRole("ADMIN")

                // Doctor APIs
                .requestMatchers(HttpMethod.GET, "/api/doctors/**")
                    .hasAnyRole("ADMIN", "DOCTOR", "RECEPTIONIST")

                .requestMatchers("/api/doctors/**")
                    .hasRole("ADMIN")

                // Appointment APIs
                .requestMatchers(HttpMethod.GET, "/api/appointments/**")
                    .hasAnyRole("ADMIN", "DOCTOR", "RECEPTIONIST")

                .requestMatchers(HttpMethod.POST, "/api/appointments/**")
                    .hasAnyRole("ADMIN", "RECEPTIONIST")

                .requestMatchers(HttpMethod.PUT, "/api/appointments/**")
                    .hasAnyRole("ADMIN", "DOCTOR", "RECEPTIONIST")

                .requestMatchers(HttpMethod.DELETE, "/api/appointments/**")
                    .hasRole("ADMIN")

                // All other APIs require authentication
                .anyRequest().authenticated()
            )

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
