package com.secure.usermanagement.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.secure.usermanagement.dto.UserResponse;
import com.secure.usermanagement.entity.User;
import com.secure.usermanagement.repository.UserRepository;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ DASHBOARD TEST
    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "ADMIN ACCESS GRANTED";
    }

    // ✅ ALL USERS (REAL DATA)
    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
            .stream()
            .map(u -> new UserResponse(
                u.getId(),
                u.getName(),
                u.getEmail(),
                u.getPhone(),
                u.getRole().name(),
                u.isEnabled()
            ))
            .toList();
    }

    // ✅ ENABLE / DISABLE USER
    @PutMapping("/users/{id}/toggle")
    public void toggleUser(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
    }

    // ✅ ADMIN STATS
    @GetMapping("/stats")
    public Map<String, Long> getAdminStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.countAllUsers());
        stats.put("admins", userRepository.countAdmins());
        stats.put("users", userRepository.countUsers());
        return stats;
    }
}
