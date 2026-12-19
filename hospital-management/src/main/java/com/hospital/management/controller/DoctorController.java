
package com.hospital.management.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.hospital.management.entity.Doctor;
import com.hospital.management.service.DoctorService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.hospital.management.dto.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:5173")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // Add Doctor
    // Add Doctor
@PostMapping
public ResponseEntity<ApiResponse<Doctor>> addDoctor(
        @Valid @RequestBody Doctor doctor) {

    Doctor savedDoctor = doctorService.addDoctor(doctor);

    ApiResponse<Doctor> response = new ApiResponse<>(
            true,
            "Doctor created successfully",
            savedDoctor
    );

    return ResponseEntity.status(HttpStatus.CREATED).body(response);
}

    // Get All Doctors
    // Get All Doctors
@GetMapping
public ResponseEntity<ApiResponse<List<Doctor>>> getAllDoctors() {

    List<Doctor> doctors = doctorService.getAllDoctors();

    ApiResponse<List<Doctor>> response = new ApiResponse<>(
            true,
            "Doctors fetched successfully",
            doctors
    );

    return ResponseEntity.ok(response);
}
    // Get Doctor By ID
    // Get Doctor By ID
@GetMapping("/{id}")
public ResponseEntity<ApiResponse<Doctor>> getDoctorById(
        @PathVariable Long id) {

    Doctor doctor = doctorService.getDoctorById(id);

    ApiResponse<Doctor> response = new ApiResponse<>(
            true,
            "Doctor fetched successfully",
            doctor
    );

    return ResponseEntity.ok(response);
}
   // Update Doctor
@PutMapping("/{id}")
public ResponseEntity<ApiResponse<Doctor>> updateDoctor(
        @PathVariable Long id,
        @Valid @RequestBody Doctor doctor) {

    Doctor updatedDoctor = doctorService.updateDoctor(id, doctor);

    ApiResponse<Doctor> response = new ApiResponse<>(
            true,
            "Doctor updated successfully",
            updatedDoctor
    );

    return ResponseEntity.ok(response);
}

    // Delete Doctor
@DeleteMapping("/{id}")
public ResponseEntity<ApiResponse<Void>> deleteDoctor(
        @PathVariable Long id) {

    doctorService.deleteDoctor(id);

    ApiResponse<Void> response = new ApiResponse<>(
            true,
            "Doctor deleted successfully",
            null
    );

    return ResponseEntity.ok(response);
}
}
