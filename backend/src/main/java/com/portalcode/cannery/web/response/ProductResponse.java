package com.portalcode.cannery.web.response;

import java.time.LocalDateTime;
import java.math.BigDecimal;

public record ProductResponse(
        Long id,
        String name,
        String description,
        String weight,
        String composition,
        BigDecimal price,
        String imageUrl,
        String category,
        LocalDateTime createdAt
) {
}
