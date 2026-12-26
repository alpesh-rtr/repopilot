package com.backend.repoPilot.service;

import com.backend.repoPilot.model.User;
import com.backend.repoPilot.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.encrypt.TextEncryptor;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final TextEncryptor textEncryptor;
    private final OAuth2AuthorizedClientService oAuth2AuthorizedClientService;


    @Transactional
    public User saveUser(OAuth2User githubUser,String token){
        User user=new User();
        long id=((Number) githubUser.getAttribute("id")).longValue();
        String username=githubUser.getAttribute("login");
        String avatarUrl=githubUser.getAttribute("avatar_url");
        user.setAccessToken(textEncryptor.encrypt(token));
        user.setGithubId(id);
        user.setAvtarUrl(avatarUrl);
        user.setGithubUsername(username);
        user.setCreatedAt(Instant.now());
        userRepository.save(user);
        return user;
    }
}