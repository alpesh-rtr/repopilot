package com.backend.repoPilot.controller;

import com.backend.repoPilot.common.ApiResponse;
import com.backend.repoPilot.common.AuthResponse;
import com.backend.repoPilot.jwt.JwtUtility;
import com.backend.repoPilot.model.AuthToken;
import com.backend.repoPilot.model.User;
import com.backend.repoPilot.repository.TokenRepository;
import com.backend.repoPilot.service.TokenService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.UUID;

@RestController
@RequestMapping("/refresh")
@AllArgsConstructor
public class Refresh {

    private final TokenRepository tokenRepository;
    private final TokenService tokenService;
    private final JwtUtility jwtUtility;

    @PostMapping
    public ResponseEntity<?> getRefreshToken(@CookieValue("refreshToken") String refreshToken){
        AuthToken token=tokenRepository.findByRefreshToken(UUID.fromString(refreshToken)).orElseThrow(()->{
            return new RuntimeException("Please login again!");
        });

        User user=token.getUser();
        String newRefreshToken=tokenService.createRefreshToken(user);
        String cookie=tokenService.createCookie(refreshToken).toString();
        String accessToken= jwtUtility.generateJwtToken(user.getUserId(),user.getGithubId());

        AuthResponse authRes=new AuthResponse(
                user.getGithubUsername(),
                accessToken
        );

        ApiResponse<?> res=new ApiResponse<>(
                true,
                "Refresh token granted!",
                authRes
        );

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, cookie)
                .body(res);
    }
}