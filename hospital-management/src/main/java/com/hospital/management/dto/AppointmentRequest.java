
package com.hospital.management.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.FutureOrPresent;

public class AppointmentRequest {

    @NotNull(message = "Appointment date is required")
@FutureOrPresent(message = "Appointment date cannot be in the past")
private LocalDate appointmentDate;

@NotNull(message = "Appointment time is required")
private LocalTime appointmentTime;

@NotBlank(message = "Status is required")
private String status;

@NotBlank(message = "Reason is required")
private String reason;

@NotNull(message = "Patient ID is required")
private Long patientId;

@NotNull(message = "Doctor ID is required")
private Long doctorId;

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }

    public void setAppointmentTime(LocalTime appointmentTime) {
        this.appointmentTime = appointmentTime;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Long getPatientId() {
        return patientId;
    }

    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }

    public Long getDoctorId() {
        return doctorId;
    }

    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }
}
