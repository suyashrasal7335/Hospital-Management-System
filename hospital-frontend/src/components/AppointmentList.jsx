import React, { useState } from "react";
import "./AppointmentList.css";
import { deleteAppointment } from "../services/appointmentService";
function AppointmentList({ appointments, onEdit, onAppointmentDeleted }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = appointments.filter(
    (appointment) =>
      appointment.patient?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      appointment.doctor?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      appointment.status?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?",
    );

    if (!confirmDelete) return;

    try {
      await deleteAppointment(id);

      alert("Appointment deleted successfully!");

      await onAppointmentDeleted();
    } catch (error) {
      console.error("Error deleting appointment:", error);
      alert("Failed to delete appointment.");
    }
  };

  return (
    <div className="appointment-list-container">
      <div className="appointment-list-header">
        <div>
          <h2>Appointment Management</h2>
          <p>Manage all hospital appointments</p>
        </div>

        <div className="appointment-count">Total: {appointments.length}</div>
      </div>

      <input
        type="text"
        placeholder="Search by patient, doctor or status..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="appointment-search"
      />

      <div className="appointment-table-wrapper">
        <table className="appointment-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Reason</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{appointment.patient?.name || "N/A"}</td>
                  <td>{appointment.doctor?.name || "N/A"}</td>
                  <td>{appointment.appointmentDate}</td>
                  <td>{appointment.appointmentTime}</td>
                  <td>
                    <span className="appointment-status">
                      {appointment.status}
                    </span>
                  </td>
                  <td>{appointment.reason}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(appointment)}
                    >
                      Edit
                    </button>

                    <button
                      className="appointment-delete-btn"
                      onClick={() => handleDelete(appointment.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-appointments">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AppointmentList;
