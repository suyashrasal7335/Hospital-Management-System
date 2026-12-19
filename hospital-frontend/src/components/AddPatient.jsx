import { useState, useEffect } from "react";
import { addPatient, updatePatient } from "../services/patientService";
import "./AddPatient.css";

function AddPatient({ onPatientAdded, selectedPatient, onCancelEdit }) {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedPatient) {
      setPatient({
        name: selectedPatient.name,
        age: selectedPatient.age,
        gender: selectedPatient.gender,
        phone: selectedPatient.phone,
        address: selectedPatient.address,
      });
    }
  }, [selectedPatient]);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const patientData = {
        ...patient,
        age: Number(patient.age),
      };

      if (selectedPatient) {
        // Update existing patient
        await updatePatient(selectedPatient.id, {
          id: selectedPatient.id,
          ...patientData,
        });

        alert("Patient updated successfully!");
        onCancelEdit();
      } else {
        // Add new patient
        await addPatient(patientData);

        alert("Patient added successfully!");
      }

      setPatient({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
      });

      await onPatientAdded();
    } catch (error) {
      console.error("Error saving patient:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-patient-container">
      <div className="patient-form-header">
        <div>
          <h2>{selectedPatient ? "Update Patient" : "Add New Patient"}</h2>
          <p>Enter patient information below</p>
        </div>

        <div className="patient-icon">✚</div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Patient Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={patient.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              min="1"
              max="120"
              value={patient.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={patient.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={patient.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              placeholder="Enter complete address"
              value={patient.address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="clear-btn"
            onClick={() =>
              setPatient({
                name: "",
                age: "",
                gender: "",
                phone: "",
                address: "",
              })
            }
          >
            Clear Form
          </button>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading
              ? "Please wait..."
              : selectedPatient
                ? "Update Patient"
                : "Add Patient"}
          </button>
          {selectedPatient && (
            <button type="button" className="cancel-btn" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddPatient;
