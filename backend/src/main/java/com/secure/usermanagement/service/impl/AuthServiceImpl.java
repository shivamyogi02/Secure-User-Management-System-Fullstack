package com.secure.usermanagement.service.impl;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.secure.usermanagement.dto.AuthResponse;
import com.secure.usermanagement.dto.LoginRequest;
import com.secure.usermanagement.dto.RegisterRequest;
import com.secure.usermanagement.entity.User;
import com.secure.usermanagement.entity.Role;
import com.secure.usermanagement.exception.ApiException;
import com.secure.usermanagement.repository.UserRepository;
import com.secure.usermanagement.security.jwt.JwtService;
import com.secure.usermanagement.service.AuthService;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // ================= REGISTER =================
    @Override
    public String register(RegisterRequest request) {

        // Email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ApiException("Email already registered");
        }

        // Phone already exists
        if (userRepository.existsByPhone(request.getPhone())) {
            throw new ApiException("Phone number already registered");
        }

        // Phone validation
        if (!request.getPhone().matches("^[6-9]\\d{9}$")) {
            throw new ApiException("Invalid phone number");
        }

        // Password validation
        if (request.getPassword().length() < 8) {
            throw new ApiException("Password must be at least 8 characters");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());

        // ✅ PASSWORD ENCODED ONCE
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // ✅ ROLE SET PROPERLY
        if (request.getRole() != null &&
            request.getRole().equalsIgnoreCase("ADMIN")) {
            user.setRole(Role.ROLE_ADMIN);
        } else {
            user.setRole(Role.ROLE_USER);
        }

        userRepository.save(user);

        return "User registered successfully";
    }

    // ================= LOGIN =================
    @Override
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ApiException("Invalid email or password"));

        // ✅ CORRECT PASSWORD MATCHING
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ApiException("Invalid email or password");
        }

        // ✅ JWT WITH ROLE
        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new AuthResponse(token, user.getRole().name());
    }
}
