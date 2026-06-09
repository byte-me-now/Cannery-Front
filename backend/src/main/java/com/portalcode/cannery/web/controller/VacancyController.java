package com.portalcode.cannery.web.controller;

import com.portalcode.cannery.service.VacancyService;
import com.portalcode.cannery.web.response.VacancyResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/vacancies")
@Tag(name = "Vacancies")
public class VacancyController {

    private final VacancyService vacancyService;

    public VacancyController(VacancyService vacancyService) {
        this.vacancyService = vacancyService;
    }

    @Operation(
            summary = "Get all vacancies",
            description = "Returns a list of all available vacancies sorted by posted date (newest first)"
    )
    @ApiResponse(
            responseCode = "200",
            description = "Successfully retrieved list of vacancies"
    )
    @GetMapping
    public ResponseEntity<List<VacancyResponse>> getAll(
            @RequestHeader(value = "Accept-Language", required = false) String acceptLanguage) {
        return ResponseEntity.ok()
                .header("Cache-Control", "public, max-age=60")
                .body(vacancyService.getAll(acceptLanguage));
    }

    @Operation(
            summary = "Get vacancy by ID",
            description = "Returns detailed information about a specific vacancy"
    )
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Successfully retrieved vacancy details"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Vacancy not found",
                    content = @Content(
                            mediaType = "application/json",
                            examples = @ExampleObject(
                                    name = "Not Found Error",
                                    value = """
                                            {
                                              "error": {
                                                "code": "NOT_FOUND",
                                                "message": "Vacancy not found"
                                              }
                                            }"""
                            )
                    )
            )
    })
    @GetMapping("/{id}")
    public ResponseEntity<VacancyResponse> getById(
            @PathVariable Long id,
            @RequestHeader(value = "Accept-Language", required = false) String acceptLanguage) {
        return vacancyService.getById(id, acceptLanguage)
                .map(v -> ResponseEntity.ok()
                        .header("Cache-Control", "public, max-age=60")
                        .body(v))
                .orElseThrow(() -> new IllegalArgumentException("Vacancy not found"));
    }

    @PostMapping(value = "/{id}/apply", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Void> apply(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String phone,
            @RequestParam(value = "resume", required = false) MultipartFile resume,
            @RequestParam(value = "coverMessage", required = false) String coverMessage) {
        vacancyService.apply(id, name, email, phone, resume, coverMessage);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

}
