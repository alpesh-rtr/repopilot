package com.backend.repoPilot.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "users")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID userId;

    @Column(unique = true,nullable = false)
    private long githubId;

    @Column(unique = true,nullable = false)
    private String githubUsername;

    private String avtarUrl;

    @Column(columnDefinition = "TEXT",nullable = false)
    private String accessToken;

    private Instant createdAt;

    @PrePersist
    void onCreate(){
        if(createdAt==null){
            createdAt=Instant.now();
        }
    }
}
