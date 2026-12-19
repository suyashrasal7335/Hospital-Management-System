
package com.hospital.management.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.hospital.management.entity.Patient;
import com.hospital.management.service.PatientService;
import jakarta.validation.Valid;
import com.hospital.management.dto.ApiResponse;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:5173")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    // Add Patient
  @PostMapping
public ResponseEntity<ApiResponse<Patient>> addPatient(
        @Valid @RequestBody Patient patient) {

    Patient savedPatient = patientService.addPatient(patient);

    ApiResponse<Patient> response = new ApiResponse<>(
            true,
            "Patient created successfully",
            savedPatient
    );

    return ResponseEntity.status(HttpStatus.CREATED).body(response);
}
    // Get All Patients
   @GetMapping
public ResponseEntity<ApiResponse<List<Patient>>> getAllPatients(
        Authentication authentication) {

    List<Patient> patients =
            patientService.getAllPatients(authentication);

    return ResponseEntity.ok(
            new ApiResponse<>(
                    true,
                    "Patients fetched successfully",
                    patients
            )
    );
}

    // Get Patient By ID
@GetMapping("/{id}")
public ResponseEntity<ApiResponse<Patient>> getPatientById(
        @PathVariable Long id,
        Authentication authentication) {

    Patient patient =
            patientService.getPatientById(id, authentication);

    return ResponseEntity.ok(
            new ApiResponse<>(
                    true,
                    "Patient fetched successfully",
                    patient
            )
    );
}

    // Update Patient
    @PutMapping("/{id}")
public ResponseEntity<ApiResponse<Patient>> updatePatient(
        @PathVariable Long id,
        @Valid @RequestBody Patient patient) {

    Patient updatedPatient = patientService.updatePatient(id, patient);

    ApiResponse<Patient> response = new ApiResponse<>(
            true,
            "Patient updated successfully",
            updatedPatient
    );

    return ResponseEntity.ok(response);
}

    // Delete Patient
    @DeleteMapping("/{id}")
public ResponseEntity<ApiResponse<Void>> deletePatient(
        @PathVariable Long id) {

    patientService.deletePatient(id);

    ApiResponse<Void> response = new ApiResponse<>(
            true,
            "Patient deleted successfully",
            null
    );

    return ResponseEntity.ok(response);
}
}
