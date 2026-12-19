
package com.hospital.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hospital.management.dto.AppointmentRequest;
import com.hospital.management.entity.Appointment;
import com.hospital.management.service.AppointmentService;
import org.springframework.http.HttpStatus;
import com.hospital.management.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    // Add Appointment
    // Add Appointment
@PostMapping
public ResponseEntity<ApiResponse<Appointment>> addAppointment(
        @Valid @RequestBody AppointmentRequest request) {

    Appointment savedAppointment =
            appointmentService.addAppointment(request);

    ApiResponse<Appointment> response = new ApiResponse<>(
            true,
            "Appointment created successfully",
            savedAppointment
    );

    return ResponseEntity.status(HttpStatus.CREATED).body(response);
}

    // Get All Appointments
@GetMapping
public ResponseEntity<ApiResponse<List<Appointment>>> getAllAppointments( Authentication authentication) {

    List<Appointment> appointments =
            appointmentService.getAllAppointments(authentication);

    ApiResponse<List<Appointment>> response = new ApiResponse<>(
            true,
            "Appointments fetched successfully",
            appointments
    );

    return ResponseEntity.ok(response);
}

    // Get Appointment By ID
@GetMapping("/{id}")
public ResponseEntity<ApiResponse<Appointment>> getAppointmentById(
        @PathVariable Long id,
        Authentication authentication) {

    Appointment appointment =
            appointmentService.getAppointmentById(id, authentication);

    return ResponseEntity.ok(
            new ApiResponse<>(
                    true,
                    "Appointment fetched successfully",
                    appointment
            )
    );
}

   // Update Appointment
@PutMapping("/{id}")
public ResponseEntity<ApiResponse<Appointment>> updateAppointment(
        @PathVariable Long id,
        @Valid @RequestBody AppointmentRequest request,
        Authentication authentication) {

    Appointment appointment =
            appointmentService.updateAppointment(id, request, authentication);

    return ResponseEntity.ok(
            new ApiResponse<>(
                    true,
                    "Appointment updated successfully",
                    appointment
            )
    );
}

   // Delete Appointment
@DeleteMapping("/{id}")
public ResponseEntity<ApiResponse<Void>> deleteAppointment(
        @PathVariable Long id) {

    appointmentService.deleteAppointment(id);

    ApiResponse<Void> response = new ApiResponse<>(
            true,
            "Appointment deleted successfully",
            null
    );

    return ResponseEntity.ok(response);
}
}
