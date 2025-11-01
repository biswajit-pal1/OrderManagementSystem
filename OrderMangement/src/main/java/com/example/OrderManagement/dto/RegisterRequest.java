package com.example.OrderManagement.dto;

import com.example.OrderManagement.model.Address;
import com.example.OrderManagement.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank private String name;
    @NotBlank @Email private String email;
    @NotBlank private String password;
    @NotNull private User.Role role;
    @NotNull private Address address;
}
