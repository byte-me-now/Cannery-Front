package com.portalcode.cannery.persistence.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "job_applications")
@Getter
@Setter
public class JobApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "vacancy_id", nullable = false)
    private Vacancy vacancy;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String phone;

    @Column(name = "resume_data", columnDefinition = "BYTEA")
    private byte[] resumeData;

    @Column(name = "cover_message", columnDefinition = "TEXT")
    private String coverMessage;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
