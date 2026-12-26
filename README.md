# B2B Order Management System

A full-stack web application designed to manage customers, products, orders, inventory, and business activities through a centralized dashboard.

## Project Overview

The B2B Order Management System helps businesses manage their daily order operations. Administrators can manage customers and products, create and track orders, update order statuses, monitor inventory, and review audit logs. Employees have restricted access based on their assigned role.

## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST APIs
- Bean Validation

### Database
- MySQL

### Testing
- JUnit 5
- Mockito
- Spring Boot Test

## Features

- Admin and Employee login
- Role-based access control
- Customer management (CRUD)
- Product management (CRUD)
- Order creation and management
- Order status updates
- Automatic stock management
- Dashboard overview
- CSV export
- Audit logging for important activities
- Input validation and error handling
- Session-based authentication

## User Roles

### Admin
- Manage customers and products
- Create, update, and delete orders
- Manage inventory
- View audit logs
- Access administrative features

### Employee
- View customers and products
- Access permitted order operations
- Update product stock
- Restricted access to administrative operations

## Project Structure

```text
B2B_Order_Management/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Prerequisites

- Java 21
- Node.js and npm
- MySQL 8.0+
- Maven Wrapper

## Setup and Installation

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd B2B_Order_Management
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE b2b_order_management;
```

Configure the database credentials using environment variables:

```powershell
$env:DB_PASSWORD = Read-Host "Enter MySQL root password"
```

### 3. Run the Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Running Tests

Navigate to the backend folder:

```powershell
.\mvnw.cmd clean test
```

### Test Results

- Total test cases: 21
- Passed: 21
- Failed: 0
- Errors: 0

Unit tests cover CustomerService, ProductService, and OrderService. The Spring Boot application context test is also included.

## Security and Validation

- Session-based authentication
- Role-based authorization
- Restricted administrative endpoints
- Server-side input validation
- Global validation exception handling
- Environment variables for database and application credentials

## Future Improvements

- Cloud deployment
- Automated API integration tests
- Enhanced reporting and analytics
- Improved dashboard visualizations

## Author

**Tohif Shaikh**

Full Stack Development Internship Project