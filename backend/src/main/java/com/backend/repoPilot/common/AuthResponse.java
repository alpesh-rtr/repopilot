package com.backend.repoPilot.common;


import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class AuthResponse {
    String accessToken;
    String username;
}