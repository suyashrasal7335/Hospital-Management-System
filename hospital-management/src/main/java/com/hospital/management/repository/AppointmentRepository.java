
package com.hospital.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hospital.management.entity.Appointment;
import java.util.List;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {
                List<Appointment> findByDoctorId(Long doctorId);

}
