import { useState } from "react";
import "./PatientList.css";
import { deletePatient } from "../services/patientService";

function PatientList({ patients, onEdit, onPatientDeleted, readOnly = false }) {
  const [search, setSearch] = useState("");

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone.includes(search),
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deletePatient(id);

      alert("Patient deleted successfully!");

      await onPatientDeleted();
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("Failed to delete patient.");
    }
  };

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <div>
          <h2>Patient Management</h2>
          <p>Manage and view all registered patients</p>
        </div>

        <div className="patient-count">Total Patients: {patients.length}</div>
      </div>

      <div className="patient-search">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search by patient name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="patient-table-wrapper">
        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Address</th>
              {!readOnly && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>#{patient.id}</td>
                  <td className="patient-name">{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.address}</td>
                  {!readOnly && (
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => onEdit(patient)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(patient.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <td colSpan={readOnly ? 6 : 7} className="no-patients"></td>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientList;
