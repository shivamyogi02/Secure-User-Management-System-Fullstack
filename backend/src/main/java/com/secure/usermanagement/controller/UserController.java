//package com.secure.usermanagement.controller;
//
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@RequestMapping("/api/user")
//public class UserController {
//
//    @GetMapping("/profile")
//    public String userProfile() {
//        return "USER ACCESS GRANTED";
//    }
//}
package com.secure.usermanagement.controller;

import com.secure.usermanagement.entity.User;
import com.secure.usermanagement.repository.UserRepository;
import com.secure.usermanagement.dto.UserProfileResponse;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ REAL USER PROFILE API
    @GetMapping("/profile")
    public UserProfileResponse getProfile(Authentication auth) {

        // auth.getName() comes from JWT (email)
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new UserProfileResponse(
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.getPhone()
        );
    }
}
