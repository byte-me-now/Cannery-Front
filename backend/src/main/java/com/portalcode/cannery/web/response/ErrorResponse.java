package com.portalcode.cannery.web.response;

public record ErrorResponse(String code, String message) {
    public record Error(String code, String message) {}

    public static ErrorResponse of(String code, String message) {
        return new ErrorResponse(code, message);
    }
}
