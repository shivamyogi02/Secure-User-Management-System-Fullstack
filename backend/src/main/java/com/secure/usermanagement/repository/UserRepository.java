package com.secure.usermanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.secure.usermanagement.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);

    // ✅ ADMIN DASHBOARD STATS
    @Query("SELECT COUNT(u) FROM User u")
    long countAllUsers();

    @Query("SELECT COUNT(u) FROM User u WHERE u.role = 'ROLE_ADMIN'")
    long countAdmins();

    @Query("SELECT COUNT(u) FROM User u WHERE u.role = 'ROLE_USER'")
    long countUsers();
}
