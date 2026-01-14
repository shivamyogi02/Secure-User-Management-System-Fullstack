package com.secure.usermanagement.service;

import com.secure.usermanagement.dto.AuthResponse;
import com.secure.usermanagement.dto.LoginRequest;
import com.secure.usermanagement.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
