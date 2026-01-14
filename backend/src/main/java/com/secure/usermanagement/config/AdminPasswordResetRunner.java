package com.secure.usermanagement.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.secure.usermanagement.entity.Role;
import com.secure.usermanagement.repository.UserRepository;

@Configuration
public class AdminPasswordResetRunner {

    @Bean
    CommandLineRunner resetAdmin(UserRepository userRepository,
                                 PasswordEncoder passwordEncoder) {

        return args -> {
            userRepository.findByEmail("admin@test.com").ifPresent(user -> {

                user.setPassword(passwordEncoder.encode("adminpassword"));

                // ✅ USE ENUM (IMPORTANT)
                user.setRole(Role.ROLE_ADMIN);

                userRepository.save(user);

                System.out.println("✅ ADMIN PASSWORD RESET DONE");
            });
        };
    }
}
