# 🏦 Banking Management System

A **production-style full-stack Banking Management System** built with modern web technologies.
This project simulates real banking operations such as account management, money transfers, deposits, withdrawals, and transaction history through a secure REST API and an interactive dashboard.

The application follows a **clean architecture pattern** with a Java backend and a React frontend.

---

# 🚀 Features

### 🔐 Authentication & Security

* User Registration
* Secure Login using JWT Authentication
* Protected Routes
* Password Encryption with BCrypt
* Role-based access support

### 💳 Banking Operations

* Create Bank Account
* View Account Balance
* Deposit Money
* Withdraw Money
* Transfer Money between accounts
* Transaction History Tracking

### 📊 Dashboard

* Modern banking dashboard UI
* Account balance overview
* Quick actions for banking operations
* Recent transactions section

### ⚙️ Backend Features

* RESTful API architecture
* Layered architecture (Controller → Service → Repository)
* Global Exception Handling
* Request Validation
* Transaction safety using `@Transactional`
* Swagger API documentation
* Concurrency control to prevent double spending

---

# 🛠 Tech Stack

## Backend

* Java
* Spring Boot
* Spring Security
* Spring Data JPA
* PostgreSQL
* JWT Authentication
* Maven

## Frontend

* React
* Tailwind CSS
* React Router
* Axios
* React Icons

## Dev Tools

* Git & GitHub
* Postman
* Swagger UI
* VS Code / IntelliJ

---

# 📁 Project Structure

## Backend (Spring Boot)

banking-system-backend

controller
service
repository
entity
dto
security
config
exception
BankingApplication.java

---

## Frontend (React)

banking-frontend

components
Sidebar.jsx
Navbar.jsx
Card.jsx

pages
Login.jsx
Register.jsx
Dashboard.jsx
Transfer.jsx
Deposit.jsx
Withdraw.jsx
Transactions.jsx

services
authService.js
accountService.js
transactionService.js

api
apiClient.js

App.jsx

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

git clone https://github.com/vishalpandey055/banking-management-system.git

---

## 2️⃣ Backend Setup

Navigate to backend folder:

cd backend

Run the application:

mvn spring-boot:run

Backend will start on:

http://localhost:8080

---

## 3️⃣ Frontend Setup

Navigate to frontend folder:

cd Frontend

Install dependencies:

npm install

Run the project:

npm run dev

Frontend will run on:

http://localhost:5173

---

# 📡 API Endpoints

### Authentication

POST /auth/register
POST /auth/login

### Account Operations

POST /accounts/create
GET /accounts/balance/{accountNumber}
POST /accounts/deposit
POST /accounts/withdraw
POST /accounts/transfer

### Transactions

GET /transactions/{accountNumber}

---

# 🔐 Security Implementation

* JWT based authentication
* Password hashing using BCrypt
* Protected routes on frontend
* Role based access support
* Transaction locking to prevent race conditions

---

# 📷 Screenshots

### 🔐 Login Page

![Login](screenshots/login.png)

### 📝 Register Page

![Register](screenshots/register.png)

### 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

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
* Secure authentication systems
* REST API design
* Modern React dashboard architecture
* Production-level backend practices

---

# 👨‍💻 Author

**Vishal Kumar Pandey**

* Computer Science Engineering Student
* Full Stack Developer (Java + React)
* Passionate about building scalable web applications

---

# ⭐ Support

If you like this project, please consider giving it a **star ⭐ on GitHub**.
