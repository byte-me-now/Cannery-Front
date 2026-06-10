package com.portalcode.cannery.common.properties;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Data
@ConfigurationProperties(prefix = "server.cors")
public class CorsProperties {
    private String[] allowedOrigins = new String[] {"http://localhost:3001"};;
}
