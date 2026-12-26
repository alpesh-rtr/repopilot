package com.backend.repoPilot.controller;

import com.backend.repoPilot.model.User;
import com.backend.repoPilot.repository.UserRepository;
import com.backend.repoPilot.service.TokenService;
import com.backend.repoPilot.service.UserService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@AllArgsConstructor
public class GithubAuth implements AuthenticationSuccessHandler {

    private final OAuth2AuthorizedClientService oAuth2AuthorizedClientService;
    private final UserRepository userRepository;
    private final UserService userService;
    private final TokenService tokenService;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {



        OAuth2User githubUser=(OAuth2User) authentication.getPrincipal();
        Long id=((Number) githubUser.getAttribute("id")).longValue();
        OAuth2AuthorizedClient client=oAuth2AuthorizedClientService.loadAuthorizedClient(
                "github",
                authentication.getName()
        );

        String accessToken=client.getAccessToken().getTokenValue();
        User user=userRepository.findByGithubId(id).orElseGet(()->{
            return userService.saveUser(githubUser,accessToken);
        });

        String refreshToken=tokenService.createRefreshToken(user);
        String cookie=tokenService.createCookie(refreshToken).toString();

        response.addHeader(HttpHeaders.SET_COOKIE,cookie);
        response.sendRedirect("http://localhost:3000");
    }
}