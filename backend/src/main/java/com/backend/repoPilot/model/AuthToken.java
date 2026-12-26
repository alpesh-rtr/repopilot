package com.backend.repoPilot.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;


@Getter
@Setter
@Entity
public class AuthToken {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    public UUID id;

    private UUID refreshToken;

    @Column(nullable = false)
    private Instant expiresAt;

    @ManyToOne
    private User user;
}
