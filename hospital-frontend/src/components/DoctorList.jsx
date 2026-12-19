import { useState } from "react";
import "./DoctorList.css";
import { deleteDoctor } from "../services/doctorService";

function DoctorList({ doctors, onEdit, onDoctorDeleted, readOnly = false }) {
  const [search, setSearch] = useState("");
  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase()) ||
      doctor.phone.includes(search),
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteDoctor(id);

      alert("Doctor deleted successfully!");

      await onDoctorDeleted();
    } catch (error) {
      console.error("Error deleting doctor:", error);
      alert("Failed to delete doctor.");
    }
  };

  return (
    <div className="doctor-list-container">
      <div className="doctor-list-header">
        <div>
          <h2>Doctor Management</h2>
          <p>Manage and view all registered doctors</p>
        </div>

        <div className="doctor-count">Total Doctors: {doctors.length}</div>
      </div>
      <div className="doctor-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search by doctor name, specialization or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="doctor-table-wrapper">
        <table className="doctor-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Doctor Name</th>
              <th>Specialization</th>
              <th>Qualification</th>
              <th>Phone</th>
              <th>Email</th>
              {!readOnly && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>#{doctor.id}</td>
                  <td className="doctor-name">{doctor.name}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.qualification}</td>
                  <td>{doctor.phone}</td>
                  <td>{doctor.email}</td>
                  {!readOnly && (
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => onEdit(doctor)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(doctor.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={readOnly ? 6 : 7} className="no-doctors"></td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorList;
