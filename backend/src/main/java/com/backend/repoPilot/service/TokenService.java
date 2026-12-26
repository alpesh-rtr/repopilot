package com.backend.repoPilot.service;

import com.backend.repoPilot.model.AuthToken;
import com.backend.repoPilot.model.User;
import com.backend.repoPilot.repository.TokenRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;


@Service
@AllArgsConstructor
public class TokenService {

    private final TokenRepository tokenRepository;

    public String createRefreshToken(User user){
        AuthToken authToken=new AuthToken();
        UUID refreshToken=UUID.randomUUID();
        authToken.setRefreshToken(refreshToken);
        authToken.setUser(user);
        authToken.setExpiresAt(Instant.now().plus(30, ChronoUnit.DAYS));
        tokenRepository.save(authToken);
        return refreshToken.toString();
    }

    public ResponseCookie createCookie(String token){
        return ResponseCookie.from("refreshToken",token)
                .httpOnly(true)
                .secure(true)
                .maxAge(Duration.ofDays(30))
                .sameSite("lax")
                .build();
    }


}
