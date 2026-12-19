package com.hospital.management.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.bind.MethodArgumentNotValidException;
import java.util.HashMap;
import java.util.Map;
import org.springframework.http.converter.HttpMessageNotReadableException;

import com.hospital.management.dto.ApiResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Handle Resource Not Found
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleResourceNotFound(
            ResourceNotFoundException ex) {

        ApiResponse<Void> response = new ApiResponse<>(
                false,
                ex.getMessage(),
                null
        );

        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    // Handle Validation Errors
@ExceptionHandler(MethodArgumentNotValidException.class)
public ResponseEntity<ApiResponse<Map<String, String>>> handleValidationErrors(
        MethodArgumentNotValidException ex) {

    Map<String, String> errors = new HashMap<>();

    ex.getBindingResult().getFieldErrors().forEach(error ->
        errors.put(error.getField(), error.getDefaultMessage())
    );

    ApiResponse<Map<String, String>> response = new ApiResponse<>(
            false,
            "Validation failed",
            errors
    );

    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
}

// Handle Invalid JSON
@ExceptionHandler(HttpMessageNotReadableException.class)
public ResponseEntity<ApiResponse<Void>> handleInvalidJson(
        HttpMessageNotReadableException ex) {

    ApiResponse<Void> response = new ApiResponse<>(
            false,
            "Invalid JSON or incorrect data type",
            null
    );

    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
}

// Handle Unexpected Errors
@ExceptionHandler(Exception.class)
public ResponseEntity<ApiResponse<Void>> handleGlobalException(
        Exception ex) {

    ApiResponse<Void> response = new ApiResponse<>(
            false,
            "Something went wrong",
            null
    );

    return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
}
}