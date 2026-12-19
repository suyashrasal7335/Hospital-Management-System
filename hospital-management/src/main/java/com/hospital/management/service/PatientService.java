
package com.hospital.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hospital.management.entity.Patient;
import com.hospital.management.exception.ResourceNotFoundException;
import com.hospital.management.repository.PatientRepository;
import com.hospital.management.entity.User;
import com.hospital.management.entity.Role;
import com.hospital.management.entity.Doctor;
import com.hospital.management.repository.DoctorRepository;
import org.springframework.security.core.Authentication;

@Service
public class PatientService {
private final PatientRepository patientRepository;
private final DoctorRepository doctorRepository;

public PatientService(
        PatientRepository patientRepository,
        DoctorRepository doctorRepository) {
    this.patientRepository = patientRepository;
    this.doctorRepository = doctorRepository;
}

    // Add Patient
    public Patient addPatient(Patient patient) {
        return patientRepository.save(patient);
    }

   // Get All Patients
public List<Patient> getAllPatients(Authentication authentication) {

    User user = (User) authentication.getPrincipal();

    // Admin and Receptionist can view all patients
    if (user.getRole() != Role.DOCTOR) {
        return patientRepository.findAll();
    }

    // Find logged-in Doctor
    Doctor doctor = doctorRepository.findByEmail(user.getEmail())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor profile not found for email: " + user.getEmail()
                )
            );

    // Return only assigned patients
    return patientRepository.findPatientsByDoctorId(doctor.getId());
}

// Get Patient By ID
public Patient getPatientById(Long id, Authentication authentication) {

    Patient patient = patientRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Patient not found with ID: " + id
                )
            );

    User user = (User) authentication.getPrincipal();

    // Admin and Receptionist can access all patients
    if (user.getRole() != Role.DOCTOR) {
        return patient;
    }

    Doctor doctor = doctorRepository.findByEmail(user.getEmail())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor profile not found for email: " + user.getEmail()
                )
            );

    // Check whether this patient has an appointment with this Doctor
    List<Patient> assignedPatients =
            patientRepository.findPatientsByDoctorId(doctor.getId());

    boolean isAssigned = assignedPatients.stream()
            .anyMatch(p -> p.getId().equals(patient.getId()));

    if (!isAssigned) {
        throw new org.springframework.web.server.ResponseStatusException(
                org.springframework.http.HttpStatus.FORBIDDEN,
                "You are not allowed to access this patient"
        );
    }

    return patient;
}

   // Update Patient
public Patient updatePatient(Long id, Patient patient) {

    Patient existingPatient = patientRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Patient not found with ID: " + id
                )
            );

    existingPatient.setName(patient.getName());
    existingPatient.setAge(patient.getAge());
    existingPatient.setGender(patient.getGender());
    existingPatient.setPhone(patient.getPhone());
    existingPatient.setAddress(patient.getAddress());

    return patientRepository.save(existingPatient);
}

    // Delete Patient
   public void deletePatient(Long id) {

    if (!patientRepository.existsById(id)) {
        throw new ResourceNotFoundException(
            "Patient not found with ID: " + id
        );
    }

    patientRepository.deleteById(id);
}
}
