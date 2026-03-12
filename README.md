# 🏦 Banking Management System

A **production-style full-stack Banking Management System** built with modern web technologies.
This project simulates real banking operations such as **account management, deposits, withdrawals, transfers, and transaction history** through a secure REST API and an interactive dashboard.

The application follows a **clean architecture pattern** with a **Java Spring Boot backend** and a **React frontend**.

---

# 🚀 Features

### 🔐 Authentication

* User Registration
* Secure Login with JWT Authentication
* Password encryption using BCrypt
* Protected API routes

### 💳 Banking Operations

* Create Bank Account
* Deposit Money
* Withdraw Money
* Transfer Funds
* View Transaction History
* Account Balance Tracking

### 📊 Dashboard

* Overview of account balance
* Quick banking actions
* Recent transaction list
* Clean modern UI

### 🔒 Security

* JWT authentication
* Role-based access support
* Transaction locking to prevent race conditions

---

# 🛠 Tech Stack

## Backend

* Java
* Spring Boot
* Spring Security
* JWT Authentication
* JPA / Hibernate
* PostgreSQL / MySQL

## Frontend

* React
* Tailwind CSS
* Axios
* React Router
* React Icons

## Tools

* Git & GitHub
* Postman
* VS Code

---

# 📂 Project Structure

```
banking-management-system
│
├── backend
│   └── Spring Boot REST API
│
├── frontend
│   └── React + Tailwind Dashboard
│
├── screenshots
│   ├── login.png
│   ├── register.png
│   └── dashboard.png
│
└── README.md
```

---

# 📷 Screenshots

## 🔐 Login Page

![Login](screenshots/login.png)

---

## 📝 Register Page

![Register](screenshots/register.png)

---

## 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/vishalpandey055/banking-management-system.git
cd banking-management-system
```

---

## 2️⃣ Backend Setup

```bash
cd backend
```

Configure database in:

```
application.properties
```

Run the Spring Boot server:

```bash
mvn spring-boot:run
```

Server runs on:

```
http://localhost:8080
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔄 API Endpoints

### Authentication

```
POST /auth/register
POST /auth/login
```

### Accounts

```
POST /api/accounts/create
POST /api/accounts/deposit
POST /api/accounts/withdraw
POST /api/accounts/transfer
GET  /api/accounts/balance/{accountNumber}
```

---

# 📈 Future Improvements

* Transaction analytics charts
* Email notifications for transactions
* Redis caching for performance
* Docker containerization
* CI/CD pipeline
* Admin dashboard
* Fraud detection rules

---

# 🎯 Learning Outcomes

This project demonstrates:

* Full-stack application development
* REST API design
* Authentication with JWT
* Secure transaction processing
* Frontend-backend integration
* Git version control

---

# 👨‍💻 Author

**Vishal Kumar Pandey**

GitHub
https://github.com/vishalpandey055

---

⭐ If you like this project, consider giving it a **star on GitHub!**
