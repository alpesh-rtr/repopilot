package com.backend.repoPilot.repository;

import com.backend.repoPilot.model.AuthToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface TokenRepository extends JpaRepository<AuthToken, UUID> {

    Optional<AuthToken> findByRefreshToken(UUID uuid);
}
