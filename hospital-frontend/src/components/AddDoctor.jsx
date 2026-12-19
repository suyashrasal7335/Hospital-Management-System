import { useState, useEffect } from "react";
import { addDoctor, updateDoctor } from "../services/doctorService";
import "./AddDoctor.css";

function AddDoctor({ onDoctorAdded, selectedDoctor, onCancelEdit }) {
  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    qualification: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDoctor({
      ...doctor,
      [name]: value,
    });
  };

  useEffect(() => {
    if (selectedDoctor) {
      setDoctor({
        name: selectedDoctor.name,
        specialization: selectedDoctor.specialization,
        qualification: selectedDoctor.qualification,
        phone: selectedDoctor.phone,
        email: selectedDoctor.email,
      });
    }
  }, [selectedDoctor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (selectedDoctor) {
        // Update existing doctor
        const doctorData = {
          id: selectedDoctor.id,
          ...doctor,
        };

        await updateDoctor(selectedDoctor.id, doctorData);

        alert("Doctor updated successfully!");
        onCancelEdit();
      } else {
        // Add new doctor
        await addDoctor(doctor);

        alert("Doctor added successfully!");
      }

      setDoctor({
        name: "",
        specialization: "",
        qualification: "",
        phone: "",
        email: "",
      });

      await onDoctorAdded();
    } catch (error) {
      console.error("Error saving doctor:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-doctor-container">
      <div className="add-doctor-header">
        <div>
          <h2>{selectedDoctor ? "Update Doctor" : "Add New Doctor"}</h2>
          <p>Register a new doctor in the hospital</p>
        </div>
        <span className="doctor-icon">🩺</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="doctor-form-grid">
          <div className="doctor-form-group">
            <label>Doctor Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter doctor name"
              value={doctor.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doctor-form-group">
            <label>Specialization</label>
            <input
              type="text"
              name="specialization"
              placeholder="e.g. Cardiologist"
              value={doctor.specialization}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doctor-form-group">
            <label>Qualification</label>
            <input
              type="text"
              name="qualification"
              placeholder="e.g. MBBS, MD"
              value={doctor.qualification}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doctor-form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={doctor.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="doctor-form-group doctor-full-width">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="doctor@example.com"
              value={doctor.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="add-doctor-btn" disabled={loading}>
          {loading
            ? "Please wait..."
            : selectedDoctor
              ? "Update Doctor"
              : "Add Doctor"}
        </button>
        {selectedDoctor && (
          <button type="button" className="cancel-btn" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default AddDoctor;
