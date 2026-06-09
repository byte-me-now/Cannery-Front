package com.portalcode.cannery.persistence.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "products")
@Getter
@Setter
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String weight;

    @Column(columnDefinition = "TEXT")
    private String composition;

    private BigDecimal price;

    @Column(name = "image_url")
    private String imageUrl;

    private String category;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
