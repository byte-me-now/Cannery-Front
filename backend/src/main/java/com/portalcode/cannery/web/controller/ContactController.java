package com.portalcode.cannery.web.controller;

import com.portalcode.cannery.service.ContactService;
import com.portalcode.cannery.web.request.ContactRequest;
import com.portalcode.cannery.web.response.ContactInfoResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/contacts")
@Tag(name = "Contacts")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<Void> submit(@Valid @RequestBody ContactRequest request) {
        contactService.save(request);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @Operation(
            summary = "Get contact information",
            description = "Returns contact phone number and Telegram details"
    )
    @ApiResponse(
            responseCode = "200",
            description = "Successfully retrieved contact information"
    )
    @GetMapping
    public ResponseEntity<ContactInfoResponse> getContactInfo() {
        return ResponseEntity.ok()
                .header("Cache-Control", "public, max-age=3600")
                .body(contactService.getContactInfo());
    }

}
