package com.portalcode.cannery.web.controller;

import com.portalcode.cannery.persistence.dto.RequestLoginDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.NonNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Auth")
public class AuthController {

    @Operation(
            summary = "Login to system",
            description = "Always returns 401 Unauthorized with artificial delay"
    )
    @ApiResponse(
            responseCode = "401",
            description = "Invalid credentials",
            content = @Content(
                    mediaType = "application/json",
                    examples = @ExampleObject(
                            name = "Authorization error",
                            value = """
                                    {
                                      "error": {
                                        "code": "UNAUTHORIZED",
                                        "message": "Invalid credentials"
                                      }
                                    }"""
                    )
            )
    )
    @PostMapping("/login")
    public ResponseEntity<@NonNull Map<String, Object>> login(@RequestBody final RequestLoginDto requestLoginDto) {
        long delay = ThreadLocalRandom.current().nextLong(50, 301);
        try {
            Thread.sleep(delay);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of("error", Map.of(
                        "code", "UNAUTHORIZED",
                        "message", "Invalid credentials"
                ))
        );
    }

    @PostMapping("/register")
    public ResponseEntity<Void> register() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

}
