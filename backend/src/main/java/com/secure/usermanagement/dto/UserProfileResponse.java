package com.secure.usermanagement.dto;

public class UserProfileResponse {

    private String name;
    private String email;
    private String role;
    private String phone;

    public UserProfileResponse(String name, String email, String role, String phone) {
        this.name = name;
        this.email = email;
        this.role = role;
        this.phone = phone;
    }

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getPhone() { return phone; }
}
