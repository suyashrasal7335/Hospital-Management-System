import { useState, useEffect } from "react";
import { getAllPatients } from "./services/patientService";
import "./App.css";
import PatientList from "./components/PatientList";
import AddPatient from "./components/AddPatient";
import DoctorList from "./components/DoctorList";
import { getAllDoctors } from "./services/doctorService";
import AddDoctor from "./components/AddDoctor";
import AppointmentList from "./components/AppointmentList";
import { getAllAppointments } from "./services/appointmentService";
import AddAppointment from "./components/AddAppointment";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [activePage, setActivePage] = useState("dashboard");
  const [showRegister, setShowRegister] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (data) => {
    setUser(data);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setIsLoggedIn(false);
    setShowRegister(false);
    setActivePage("dashboard");

    setPatients([]);
    setDoctors([]);
    setAppointments([]);
  };

  // Identify logged-in role
  const isAdmin = user?.role === "ADMIN";
  const isDoctor = user?.role === "DOCTOR";
  const isReceptionist = user?.role === "RECEPTIONIST";

  // Filter appointments for logged-in doctor
  const dashboardAppointments = isDoctor
    ? appointments.filter(
        (appointment) =>
          appointment.doctor?.email?.trim().toLowerCase() ===
          user?.email?.trim().toLowerCase(),
      )
    : appointments;

  // Dashboard statistics
  const totalPatients = isDoctor
    ? new Set(
        dashboardAppointments
          .map((appointment) => appointment.patient?.id)
          .filter(Boolean),
      ).size
    : patients.length;

  const totalDoctors = doctors.length;

  const totalAppointments = dashboardAppointments.length;

  const today = new Date().toLocaleDateString("en-CA");

  const todaysAppointments = dashboardAppointments.filter(
    (appointment) => appointment.appointmentDate === today,
  ).length;

  const todayAppointmentsList = dashboardAppointments.filter(
    (appointment) => appointment.appointmentDate === today,
  );

  const upcomingAppointments = dashboardAppointments
    .filter(
      (appointment) =>
        appointment.appointmentDate > today &&
        appointment.status !== "Cancelled",
    )
    .sort((a, b) => a.appointmentDate.localeCompare(b.appointmentDate));

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
  };

  const handleEditAppointment = (appointment) => {
    setSelectedAppointment(appointment);
  };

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
      console.error("Error fetching doctors:", error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const response = await getAllAppointments();

      setAppointments(response.data.data);
    } catch (error) {
      console.log("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
    fetchAppointments();
  }, []);

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    // </div>  .\mvnw.cmd spring-boot:run

    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">✚</span>
          <div>
            <h2>MediCare</h2>
            <small>HOSPITAL MANAGEMENT</small>
          </div>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a
            href="#"
            className={
              activePage === "dashboard" && !showRegister ? "active" : ""
            }
            onClick={(e) => {
              e.preventDefault();
              setActivePage("dashboard");
              setShowRegister(false);
            }}
          >
            <span>▦</span> Dashboard
          </a>

          <a
            href="#"
            className={activePage === "patients" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActivePage("patients");
              setShowRegister(false);
            }}
          >
            <span>♙</span> Patients
          </a>

          {user?.role !== "DOCTOR" && (
            <a
              href="#"
              className={activePage === "doctors" ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                setActivePage("doctors");
                setShowRegister(false);
              }}
            >
              <span>⚕</span> Doctors
            </a>
          )}

          <a
            href="#"
            className={activePage === "appointments" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActivePage("appointments");
              setShowRegister(false);
            }}
          >
            <span>▣</span> Appointments
          </a>

          {isAdmin && (
            <a
              href="#"
              className={showRegister ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                setShowRegister(true);
              }}
            >
              <span>♙</span> Register Staff
            </a>
          )}
        </nav>

        <div className="sidebar-user">
          <div className="user-icon">♙</div>
          <div>
            <strong>{user?.name || "MediCare Admin"}</strong>
            <small>{user?.role || "Administrator"}</small>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <span>↪</span> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navigation */}
        <div className="top-bar">
          <div className="breadcrumb">
            MediCare <span>›</span>
            <strong>
              {showRegister
                ? "Register Staff"
                : activePage.charAt(0).toUpperCase() + activePage.slice(1)}
            </strong>
          </div>

          <div className="workspace-badge">
            🛡 {user?.role || "Admin"} workspace
          </div>
        </div>

        {/* Register Staff */}
        {showRegister && isAdmin && (
          <Register onLoginClick={() => setShowRegister(false)} />
        )}

        {/* Dashboard */}
        {!showRegister && activePage === "dashboard" && (
          <>
            <section className="welcome-banner">
              <div className="welcome-content">
                <span className="section-eyebrow">DAILY OVERVIEW</span>

                <h1>
                  {isAdmin
                    ? "Admin Dashboard"
                    : isDoctor
                      ? "Doctor Dashboard"
                      : "Receptionist Dashboard"}
                </h1>

                <p>Welcome back, {user?.name}! Here's your overview.</p>
              </div>

              <div className="welcome-decoration">✚</div>

              <div className="dashboard-date">
                <div className="date-icon">▦</div>
                <div>
                  <span>Today's date</span>
                  <h3>
                    {new Date().toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </h3>
                </div>
              </div>
            </section>

            {/* Statistics */}
            <section className="stats-container">
              <div className="stat-card patient-card">
                <div className="stat-icon">♙</div>
                <div>
                  <h3>Total Patients</h3>
                  <h2>{totalPatients}</h2>
                </div>
              </div>

              {isAdmin && (
                <div className="stat-card doctor-card">
                  <div className="stat-icon">⚕</div>
                  <div>
                    <h3>Total Doctors</h3>
                    <h2>{totalDoctors}</h2>
                  </div>
                </div>
              )}

              <div className="stat-card appointment-card">
                <div className="stat-icon">▦</div>
                <div>
                  <h3>{isDoctor ? "My Appointments" : "Total Appointments"}</h3>
                  <h2>{totalAppointments}</h2>
                </div>
              </div>

              <div className="stat-card today-card">
                <div className="stat-icon">◷</div>
                <div>
                  <h3>Today's Appointments</h3>
                  <h2>{todaysAppointments}</h2>
                </div>
              </div>
            </section>

            {/* Appointment Schedule */}
            <section className="schedule-section">
              <div className="schedule-heading">
                <div>
                  <h2>Appointment schedule</h2>
                  <p>
                    See today's visits first, then look ahead to what's booked.
                  </p>
                </div>

                <button
                  className="view-all-btn"
                  onClick={() => setActivePage("appointments")}
                >
                  View all appointments →
                </button>
              </div>

              {/* Today's Appointments */}
              <div className="schedule-card">
                <div className="schedule-card-header">
                  <div className="schedule-title">
                    <div className="schedule-icon">◷</div>
                    <div>
                      <h3>Today's Appointments</h3>
                      <p>
                        {new Date().toLocaleDateString("en-IN", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <span className="visit-count">
                    {todayAppointmentsList.length} visits
                  </span>
                </div>

                <div className="schedule-table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Reason</th>
                      </tr>
                    </thead>

                    <tbody>
                      {todayAppointmentsList.length > 0 ? (
                        todayAppointmentsList.map((appointment) => (
                          <tr key={appointment.id}>
                            <td>{appointment.patient?.name || "N/A"}</td>
                            <td>{appointment.doctor?.name || "N/A"}</td>
                            <td className="appointment-time">
                              {appointment.appointmentTime?.substring(0, 5)}
                            </td>
                            <td>
                              <span
                                className={`status-badge ${appointment.status?.toLowerCase()}`}
                              >
                                ● {appointment.status}
                              </span>
                            </td>
                            <td>{appointment.reason || "N/A"}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="empty-message">
                            No appointments scheduled for today.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div className="schedule-card">
                <div className="schedule-card-header">
                  <div className="schedule-title">
                    <div className="schedule-icon upcoming-icon">▦</div>
                    <div>
                      <h3>Upcoming Appointments</h3>
                      <p>Visits after today</p>
                    </div>
                  </div>

                  <span className="visit-count">
                    {upcomingAppointments.length} visits
                  </span>
                </div>

                <div className="schedule-table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date and Time</th>
                        <th>Status</th>
                        <th>Reason</th>
                      </tr>
                    </thead>

                    <tbody>
                      {upcomingAppointments.length > 0 ? (
                        upcomingAppointments.map((appointment) => (
                          <tr key={appointment.id}>
                            <td>{appointment.patient?.name || "N/A"}</td>
                            <td>{appointment.doctor?.name || "N/A"}</td>
                            <td>
                              <strong>{appointment.appointmentDate}</strong>
                              <small className="table-subtext">
                                {appointment.appointmentTime?.substring(0, 5)}
                              </small>
                            </td>
                            <td>
                              <span
                                className={`status-badge ${appointment.status?.toLowerCase()}`}
                              >
                                ● {appointment.status}
                              </span>
                            </td>
                            <td>{appointment.reason || "N/A"}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="empty-message">
                            No upcoming appointments found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Patients */}
        {!showRegister && activePage === "patients" && (
          <>
            {user?.role !== "DOCTOR" && (
              <AddPatient
                onPatientAdded={fetchPatients}
                selectedPatient={selectedPatient}
                onCancelEdit={() => setSelectedPatient(null)}
              />
            )}

            <PatientList
              patients={patients}
              onEdit={user?.role !== "DOCTOR" ? handleEditPatient : undefined}
              onPatientDeleted={fetchPatients}
              readOnly={user?.role === "DOCTOR"}
            />
          </>
        )}

        {/* Doctors */}
        {!showRegister && activePage === "doctors" && (
          <>
            {isAdmin && (
              <AddDoctor
                onDoctorAdded={fetchDoctors}
                selectedDoctor={selectedDoctor}
                onCancelEdit={() => setSelectedDoctor(null)}
              />
            )}

            <DoctorList
              doctors={doctors}
              onEdit={isAdmin ? handleEditDoctor : undefined}
              onDoctorDeleted={fetchDoctors}
              readOnly={!isAdmin}
            />
          </>
        )}

        {/* Appointments */}
        {!showRegister && activePage === "appointments" && (
          <>
            {user?.role !== "DOCTOR" && (
              <AddAppointment
                onAppointmentAdded={fetchAppointments}
                selectedAppointment={selectedAppointment}
                onCancelEdit={() => setSelectedAppointment(null)}
              />
            )}

            <AppointmentList
              appointments={dashboardAppointments}
              onEdit={
                user?.role !== "DOCTOR" ? handleEditAppointment : undefined
              }
              onAppointmentDeleted={fetchAppointments}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
