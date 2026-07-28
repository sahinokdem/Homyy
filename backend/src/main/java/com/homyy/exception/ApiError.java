package com.homyy.exception;

import java.time.Instant;
import java.util.Map;

/** Standard JSON error body returned by every failed request. */
public record ApiError(
        int status,
        String message,
        Map<String, String> fieldErrors,
        Instant timestamp
) {
    public static ApiError of(int status, String message) {
        return new ApiError(status, message, null, Instant.now());
    }

    public static ApiError of(int status, String message, Map<String, String> fieldErrors) {
        return new ApiError(status, message, fieldErrors, Instant.now());
    }
}
