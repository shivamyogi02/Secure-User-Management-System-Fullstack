package com.secure.usermanagement.dto;

public record UserProfileUpdateRequest(
        String name,
        String phone
) {}
