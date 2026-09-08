# ☀️ Solar System Complaint Management Portal

A **role-based web application for managing complaints and service requests related to solar systems**, designed to streamline communication between customers, administrators, and technicians.

The system provides role-specific workflows for **Users, Administrators, and Technicians**, with backend APIs and database-driven complaint management.

---

## 📌 Overview

The **Solar System Complaint Management Portal** provides a centralized platform for reporting, managing, and resolving solar system faults and service complaints.

Instead of handling complaints through disconnected communication channels, the portal organizes the complete complaint workflow through a structured web application backed by a relational database.

### Core Workflow

```text
User
  │
  │ Submit Complaint
  ▼
Complaint Management System
  │
  ├──► Administrator
  │       │
  │       └──► Manage / Assign Complaint
  │
  └──► Technician
          │
          └──► Diagnose / Resolve Fault
```

---

## ✨ Key Features

### 👤 User Management

* User-oriented complaint submission
* Role-based access to application functionality
* Complaint and service-request workflow

### 🛠️ Complaint & Fault Management

* Create and manage solar-system complaints
* Structured complaint information
* Database-backed complaint records
* Fault/service request tracking

### 🔐 Role-Based Access Control

The application separates functionality according to user roles:

| Role              | Responsibility                              |
| ----------------- | ------------------------------------------- |
| **User**          | Submit and track complaints                 |
| **Administrator** | Manage complaints and coordinate workflows  |
| **Technician**    | Handle assigned technical issues and faults |

### 🔄 Role-Specific Workflows

Each role interacts with the system according to its responsibilities, providing a structured process from complaint registration to technical resolution.

### 🗄️ Database-Driven Backend

Complaint and fault information is stored and managed through a **MySQL relational database**, enabling structured data handling and persistence.

### 🌐 Backend APIs

The application uses **Node.js and Express.js** to implement backend functionality and application routes.

---

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────┐
│                Web Interface                 │
│             EJS / HTML / CSS / JS           │
└──────────────────────┬──────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────┐
│              Express.js Server              │
│                                             │
│  ┌─────────────┐  ┌──────────────────────┐  │
│  │   Routes    │  │    Controllers       │  │
│  └─────────────┘  └──────────────────────┘  │
│                                             │
│        Authentication & Role Handling       │
└──────────────────────┬──────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────┐
│                   MySQL                     │
│                                             │
│       Users • Complaints • Faults           │
└─────────────────────────────────────────────┘
```

---

## 🧰 Technology Stack

### Frontend

* HTML
* CSS
* JavaScript
* EJS

### Backend

* Node.js
* Express.js

### Database

* MySQL

### Development

* npm
* REST-style backend routes
* MVC-oriented application structure

---

## 📂 Project Structure

```text
ComplaintPortal/
│
├── controllers/
│   └── Application Controllers
│
├── routes/
│   └── Application Routes
│
├── views/
│   └── EJS Templates
│
├── public/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── database/
│   └── Database Configuration
│
├── package.json
├── package-lock.json
└── README.md
```

> Directory names may vary depending on the deployed version of the project.

---

## 🔐 Security & Access Control

Security was considered through separation of functionality based on user roles.

Key security concepts demonstrated include:

* **Role-Based Access Control (RBAC)**
* Authentication and authorization workflows
* Server-side route handling
* Controlled access to role-specific functionality
* Database-backed user and complaint management

---

## 🔄 Complaint Management Lifecycle

```text
1. User
   │
   ▼
2. Submit Complaint
   │
   ▼
3. Complaint Stored in Database
   │
   ▼
4. Administrator Reviews Complaint
   │
   ▼
5. Technical Handling
   │
   ▼
6. Fault Resolution
   │
   ▼
7. Complaint Updated / Completed
```

This workflow provides a structured approach to handling solar-system service requests and technical faults.

---

## 🚀 Getting Started

### Prerequisites

Make sure the following are installed:

* Node.js
* npm
* MySQL

### 1. Clone the Repository

```bash
git clone https://github.com/ritika-kabiraj/solar-complaint-management-portal.git
cd solar-complaint-management-portal
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure MySQL

Create the required MySQL database and configure the application's database connection according to the project's configuration.

### 4. Start the Application

```bash
npm start
```

The application can then be accessed through the configured local server address.

---

## 🧪 Testing

The application can be tested by validating the workflows associated with each role:

### User

* Login
* Submit a complaint
* Verify complaint information

### Administrator

* Login
* Review complaints
* Manage complaint workflow

### Technician

* Login
* Access technical complaint information
* Process assigned fault/service requests

---

## 💡 Learning Outcomes

This project provided practical experience with:

* Full-stack web application development
* Node.js backend development
* Express.js routing and APIs
* MySQL database integration
* SQL and database operations
* Role-Based Access Control
* Authentication and authorization
* MVC-oriented application organization
* Frontend-backend integration
* Real-world complaint and service workflows

---

## 🔮 Future Improvements

Potential enhancements include:

* 📊 Admin analytics dashboard
* 📍 Technician location and service tracking
* 🔔 Real-time complaint notifications
* 📱 Responsive mobile interface
* 📧 Email/SMS complaint updates
* 📈 Complaint resolution analytics
* 🧾 Automated service reports
* 🔐 Stronger authentication and session security
* ☁️ Cloud deployment
* 📝 Complete complaint history and audit logging

---

## 👩‍💻 Project Context

This project was developed as part of a **Full Stack Internship at Rajasthan Electronics & Instruments Limited (REIL)**, with a focus on building a complaint management system for solar-system service workflows.

---

## 📄 License

This project is intended primarily for **educational and portfolio purposes**.

---

⭐ **If you find this project useful, consider giving the repository a star.**
