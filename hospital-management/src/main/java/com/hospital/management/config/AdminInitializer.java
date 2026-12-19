
package com.hospital.management.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hospital.management.entity.Role;
import com.hospital.management.entity.User;
import com.hospital.management.repository.UserRepository;

@Configuration
public class AdminInitializer {

   @Bean
public CommandLineRunner createAdmin(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder) {

    return args -> {

        User admin = userRepository
                .findByEmail("admin@medicare.com")
                .orElse(null);

        if (admin == null) {

            admin = new User();
            admin.setName("MediCare Admin");
            admin.setEmail("admin@medicare.com");
            admin.setPassword("Admin@123");
            admin.setRole(Role.ADMIN);
        }

        // Encode only if the password is not already BCrypt
        if (!admin.getPassword().startsWith("$2a$")
                && !admin.getPassword().startsWith("$2b$")) {

            admin.setPassword(
                passwordEncoder.encode(admin.getPassword())
            );

            userRepository.save(admin);

            System.out.println("Admin password encoded successfully!");
        }
        
    };
}
}
