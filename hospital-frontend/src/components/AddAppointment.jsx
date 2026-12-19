import React, { useEffect, useState } from "react";
import {
  addAppointment,
  updateAppointment,
} from "../services/appointmentService";
import { getAllPatients } from "../services/patientService";
import { getAllDoctors } from "../services/doctorService";
import "./AddAppointment.css";

function AddAppointment({
  onAppointmentAdded,
  selectedAppointment,
  onCancelEdit,
}) {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [appointment, setAppointment] = useState({
    appointmentDate: "",
    appointmentTime: "",
    status: "Scheduled",
    reason: "",
    patientId: "",
    doctorId: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await getAllPatients();
      setPatients(response.data.data);
    } catch (error) {
      console.log("Error fetching patients:", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const response = await getAllDoctors();
      setDoctors(response.data.data);
    } catch (error) {
      console.log("Error fetching doctors:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAppointment({
      ...appointment,
      [name]: value,
    });
  };

  useEffect(() => {
    if (selectedAppointment) {
      setAppointment({
        appointmentDate: selectedAppointment.appointmentDate,
        appointmentTime: selectedAppointment.appointmentTime,
        status: selectedAppointment.status,
        reason: selectedAppointment.reason,
        patientId: String(selectedAppointment.patient?.id || ""),
        doctorId: String(selectedAppointment.doctor?.id || ""),
      });
    }
  }, [selectedAppointment]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const appointmentData = {
        ...appointment,
        patientId: Number(appointment.patientId),
        doctorId: Number(appointment.doctorId),
      };

      if (selectedAppointment) {
        await updateAppointment(selectedAppointment.id, {
          id: selectedAppointment.id,
          ...appointmentData,
        });

        alert("Appointment updated successfully!");

        onCancelEdit();
      } else {
        await addAppointment(appointmentData);

        alert("Appointment added successfully!");
      }

      setAppointment({
        appointmentDate: "",
        appointmentTime: "",
        status: "Scheduled",
        reason: "",
        patientId: "",
        doctorId: "",
      });

      await onAppointmentAdded();
    } catch (error) {
      console.error("Error saving appointment:", error);
      alert("Failed to save appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-appointment-container">
      <div className="appointment-form-heading">
        <h2>
          {selectedAppointment ? "Update Appointment" : "Book New Appointment"}
        </h2>
        <p>Enter the details to schedule an appointment</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="appointment-form-grid">
          <div className="appointment-form-group">
            <label>Select Patient</label>
            <select
              name="patientId"
              value={appointment.patientId}
              onChange={handleChange}
              required
            >
              <option value="">Choose Patient</option>

              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>

          <div className="appointment-form-group">
            <label>Select Doctor</label>
            <select
              name="doctorId"
              value={appointment.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">Choose Doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="appointment-form-group">
            <label>Appointment Date</label>
            <input
              type="date"
              name="appointmentDate"
              value={appointment.appointmentDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="appointment-form-group">
            <label>Appointment Time</label>
            <input
              type="time"
              name="appointmentTime"
              value={appointment.appointmentTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="appointment-form-group">
            <label>Status</label>
            <select
              name="status"
              value={appointment.status}
              onChange={handleChange}
              required
            >
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="appointment-form-group">
            <label>Reason</label>
            <input
              type="text"
              name="reason"
              placeholder="Enter appointment reason"
              value={appointment.reason}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : selectedAppointment
              ? "Update Appointment"
              : "Book Appointment"}
        </button>

        {selectedAppointment && (
          <button
            type="button"
            className="cancel-edit-btn"
            onClick={() => {
              setAppointment({
                appointmentDate: "",
                appointmentTime: "",
                status: "Scheduled",
                reason: "",
                patientId: "",
                doctorId: "",
              });
              onCancelEdit();
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default AddAppointment;
