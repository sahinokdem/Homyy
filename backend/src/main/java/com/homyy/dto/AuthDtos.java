package com.homyy.dto;

import com.homyy.model.Role;
import com.homyy.model.User;
import jakarta.validation.constraints.*;

public class AuthDtos {

    public record RegisterRequest(
            @NotBlank(message = "Ad Soyad zorunludur.")
            @Size(max = 100, message = "Ad Soyad en fazla 100 karakter olabilir.")
            String fullName,

            @NotBlank(message = "E-posta zorunludur.")
            @Email(message = "Geçerli bir e-posta adresi girin.")
            String email,

            @NotBlank(message = "Şifre zorunludur.")
            @Size(min = 6, max = 72, message = "Şifre en az 6 karakter olmalıdır.")
            String password,

            @NotNull(message = "Rol seçimi zorunludur.")
            Role role,

            String university,
            String phone
    ) {}

    public record LoginRequest(
            @NotBlank(message = "E-posta zorunludur.")
            @Email(message = "Geçerli bir e-posta adresi girin.")
            String email,

            @NotBlank(message = "Şifre zorunludur.")
            String password
    ) {}

    public record UserDto(Long id, String fullName, String email, Role role,
                          String university, String phone, String bio) {
        public static UserDto from(User u) {
            return new UserDto(u.getId(), u.getFullName(), u.getEmail(), u.getRole(),
                    u.getUniversity(), u.getPhone(), u.getBio());
        }
    }

    public record AuthResponse(String token, UserDto user) {}
}
