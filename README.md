# 🏥 Hospital Management System

## 📌 Project Overview

The **Hospital Management System** is a web-based application designed to simplify and manage hospital operations efficiently. It provides a centralized platform for managing patient information, doctor details, and appointments.

The system allows users to register and log in, manage patient records, view doctor information, and schedule appointments. It helps reduce manual paperwork, improves data organization, and makes hospital management easier and more efficient.

## 🚀 Features

- **User Authentication:** User registration and login functionality.
- **Patient Management:** Add, view, update, and delete patient records.
- **Doctor Management:** Manage doctor information and details.
- **Appointment Management:** Schedule, view, update, and manage appointments.
- **Dashboard:** Provides an organized interface to access hospital management features.
- **Database Integration:** Stores and manages hospital information using MySQL.
- **Responsive UI:** User-friendly interface for easy navigation.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Axios
- React Router

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- RESTful APIs
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub

## 📂 Project Structure

```text
HospitalManagementSystem/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── backend/
    ├── src/
    │   └── main/
    │       ├── java/
    │       │   └── com/hospital/management/
    │       └── resources/
    ├── pom.xml
    └── mvnw.cmd
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Setup Backend

Navigate to the backend directory:

```bash
cd hospital-management
```

Configure your MySQL database connection in `application.properties`.

Run the Spring Boot application:

```bash
mvnw.cmd spring-boot:run
```

Backend will run at:

`http://localhost:8080`

### 3. Setup Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend will run at:

`http://localhost:5173`

## 🗄️ Database Configuration

Create a MySQL database and configure the following properties in your backend `application.properties` file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

**Note:** Update the database name and credentials according to your local MySQL configuration.

## 🎯 Project Objectives

- To digitize hospital management operations.
- To maintain patient and doctor records efficiently.
- To simplify appointment scheduling and management.
- To reduce manual paperwork.
- To provide a user-friendly hospital management platform.

## 👨‍💻 Developed By

**Suyash Rasal & Team**

**Project:** Hospital Management System

**Technology:** React.js, Java Spring Boot & MySQL

## 📄 License

This project was developed for educational purposes as part of an academic project.
