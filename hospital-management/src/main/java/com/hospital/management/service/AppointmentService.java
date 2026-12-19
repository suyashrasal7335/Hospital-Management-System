
package com.hospital.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hospital.management.entity.Appointment;
import com.hospital.management.entity.Patient;
import com.hospital.management.exception.ResourceNotFoundException;
import com.hospital.management.entity.Doctor;

import com.hospital.management.repository.AppointmentRepository;
import com.hospital.management.repository.PatientRepository;
import com.hospital.management.repository.DoctorRepository;
import com.hospital.management.dto.AppointmentRequest;
import org.springframework.security.core.Authentication;
import com.hospital.management.entity.User;
import com.hospital.management.entity.Role;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository) {

        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

// Add Appointment
public Appointment addAppointment(AppointmentRequest request) {

    Patient patient = patientRepository.findById(request.getPatientId())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Patient not found with ID: " + request.getPatientId()
                )
            );

    Doctor doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor not found with ID: " + request.getDoctorId()
                )
            );

    Appointment appointment = new Appointment();

    appointment.setAppointmentDate(request.getAppointmentDate());
    appointment.setAppointmentTime(request.getAppointmentTime());
    appointment.setStatus(request.getStatus());
    appointment.setReason(request.getReason());
    appointment.setPatient(patient);
    appointment.setDoctor(doctor);

    return appointmentRepository.save(appointment);
}

  // Get All Appointments
public List<Appointment> getAllAppointments(
        Authentication authentication) {

    User user = (User) authentication.getPrincipal();

    // Admin and Receptionist can see all appointments
    if (user.getRole() != Role.DOCTOR) {
        return appointmentRepository.findAll();
    }

    // Find the logged-in Doctor's profile
    Doctor doctor = doctorRepository.findByEmail(user.getEmail())
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Doctor profile not found for email: " + user.getEmail()));

    // Return only appointments assigned to this Doctor
    return appointmentRepository.findByDoctorId(doctor.getId());
}

   
// Get Appointment By ID
public Appointment getAppointmentById(
        Long id, Authentication authentication) {

    Appointment appointment = appointmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Appointment not found with ID: " + id));

    User user = (User) authentication.getPrincipal();

    // Admin and Receptionist can access all appointments
    if (user.getRole() != Role.DOCTOR) {
        return appointment;
    }

    // Find logged-in Doctor profile
    Doctor doctor = doctorRepository.findByEmail(user.getEmail())
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Doctor profile not found for email: " + user.getEmail()));

    // Check appointment ownership
    if (!appointment.getDoctor().getId().equals(doctor.getId())) {
        throw new org.springframework.security.access.AccessDeniedException(
                "You are not allowed to access this appointment");
    }

    return appointment;
}


   // Update Appointment
// Update Appointment
public Appointment updateAppointment(
        Long id,
        AppointmentRequest request,
        Authentication authentication) {

    Appointment appointment = appointmentRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Appointment not found with ID: " + id
                )
            );

    User user = (User) authentication.getPrincipal();

    // Doctor-specific security
    if (user.getRole() == Role.DOCTOR) {

        Doctor loggedInDoctor = doctorRepository.findByEmail(user.getEmail())
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Doctor profile not found for email: " + user.getEmail()
                    )
                );

        // Check appointment ownership
        if (appointment.getDoctor() == null ||
                !appointment.getDoctor().getId().equals(loggedInDoctor.getId())) {

            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.FORBIDDEN,
                    "You are not allowed to update this appointment"
            );
        }

        // Doctor cannot change patient or assigned doctor
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setStatus(request.getStatus());
        appointment.setReason(request.getReason());

        return appointmentRepository.save(appointment);
    }

    // Admin and Receptionist can update all appointment fields
    Patient patient = patientRepository.findById(request.getPatientId())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Patient not found with ID: " + request.getPatientId()
                )
            );

    Doctor doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor not found with ID: " + request.getDoctorId()
                )
            );

    appointment.setAppointmentDate(request.getAppointmentDate());
    appointment.setAppointmentTime(request.getAppointmentTime());
    appointment.setStatus(request.getStatus());
    appointment.setReason(request.getReason());
    appointment.setPatient(patient);
    appointment.setDoctor(doctor);

    return appointmentRepository.save(appointment);
}
    // Delete Appointment
public void deleteAppointment(Long id) {

    if (!appointmentRepository.existsById(id)) {
        throw new ResourceNotFoundException(
            "Appointment not found with ID: " + id
        );
    }

    appointmentRepository.deleteById(id);
}
}
