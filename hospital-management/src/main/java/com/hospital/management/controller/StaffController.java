
package com.hospital.management.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.hospital.management.dto.ApiResponse;
import com.hospital.management.dto.CreateStaffRequest;
import com.hospital.management.entity.User;
import com.hospital.management.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "http://localhost:5173")
public class StaffController {

    private final UserService userService;

    public StaffController(UserService userService) {
        this.userService = userService;
    }

    // Create Doctor or Receptionist
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> createStaff(
            @Valid @RequestBody CreateStaffRequest request) {

        User savedUser = userService.createStaff(request);

        ApiResponse<String> response = new ApiResponse<>(
                true,
                "Staff account created successfully",
                "Staff ID: " + savedUser.getId()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}
