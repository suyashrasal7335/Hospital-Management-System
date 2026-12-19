
package com.hospital.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hospital.management.entity.Doctor;
import com.hospital.management.exception.ResourceNotFoundException;
import com.hospital.management.repository.DoctorRepository;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    // Add Doctor
    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    // Get All Doctors
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // Get Doctor By ID
    public Doctor getDoctorById(Long id) {

    return doctorRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor not found with ID: " + id
                )
            );
}

    // Update Doctor
   public Doctor updateDoctor(Long id, Doctor doctor) {

    Doctor existingDoctor = doctorRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Doctor not found with ID: " + id
                )
            );

    existingDoctor.setName(doctor.getName());
    existingDoctor.setSpecialization(doctor.getSpecialization());
    existingDoctor.setQualification(doctor.getQualification());
    existingDoctor.setPhone(doctor.getPhone());
    existingDoctor.setEmail(doctor.getEmail());

    return doctorRepository.save(existingDoctor);
}

    // Delete Doctor
public void deleteDoctor(Long id) {

    if (!doctorRepository.existsById(id)) {
        throw new ResourceNotFoundException(
            "Doctor not found with ID: " + id
        );
    }

    doctorRepository.deleteById(id);
}
}
