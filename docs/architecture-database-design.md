# B2B Order Management System
## Architecture and Database Design

**Project Author:** Tohif Shaikh  
**Organization:** Arrowstack  
**Architecture:** Three-Layer Full Stack Architecture

---

## 1. System Architecture

The application follows a frontend-backend-database architecture.

### Architecture Layers

1. Presentation Layer
   - React.js
   - Vite
   - HTML and CSS
   - User interface and interaction.

2. Application Layer
   - Java
   - Spring Boot
   - REST Controllers
   - Service classes
   - Authentication and authorization
   - Input validation and business logic.

3. Data Layer
   - MySQL
   - Spring Data JPA
   - Hibernate
   - Repositories and database entities.

## 2. Application Workflow

1. The user opens the React frontend.
2. The user enters login credentials.
3. The frontend sends an authentication request to the Spring Boot backend.
4. The backend authenticates the user and establishes a session.
5. The frontend communicates with protected REST APIs.
6. Controllers validate requests and invoke service methods.
7. Services perform business operations through repositories.
8. Repositories interact with the MySQL database.
9. The backend returns responses to the frontend.
10. Important business operations are recorded in audit logs.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Java, Spring Boot |
| API | REST |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, session-based authentication |
| Password Hashing | BCrypt |
| Testing | JUnit, Mockito |
| Version Control | Git, GitHub |

## 4. Backend Package Structure

The backend is organized into the following components:

- config: Security and user initialization configuration.
- controller: REST API endpoints.
- dto: Request and response data transfer objects.
- entity: Database entity classes.
- exception: Global exception handling.
- repository: Database access interfaces.
- service: Business logic and application operations.

## 5. Database Design

The application uses MySQL as its relational database.

### Main Entities

1. User
   - Stores application user information and roles.
   - Supports ADMIN and EMPLOYEE roles.

2. Customer
   - Stores customer details such as name, email, phone and address.

3. Product
   - Stores product information, description, price, category and available quantity.

4. CustomerOrder
   - Stores order information, customer association, order date, status and total amount.

5. OrderItem
   - Stores individual products and quantities associated with an order.

6. AuditLog
   - Stores important application activities, including action type, entity type, entity ID and description.

## 6. Entity Relationships

- One customer can have multiple orders.
- Each order belongs to one customer.
- One order can contain multiple order items.
- Each order item references a product.
- A product can appear in multiple order items.
- Audit logs record activities related to business entities.

### Conceptual Relationship Diagram

Customer (1) -------- (Many) CustomerOrder

CustomerOrder (1) --- (Many) OrderItem

Product (1) ---------- (Many) OrderItem

User ----------------- Role-based access

AuditLog ------------- Business activity records

## 7. Authentication and Authorization

- Users authenticate through the login API.
- Spring Security manages authentication and sessions.
- Passwords are stored using BCrypt hashing.
- ADMIN users have access to administrative features.
- EMPLOYEE users have restricted permissions.
- Audit log access is restricted to ADMIN users.

## 8. API and Validation Design

- REST controllers expose application endpoints.
- Service classes handle business rules.
- Repository interfaces handle database operations.
- DTOs transfer request and response data.
- Jakarta Bean Validation checks incoming data.
- Global exception handling returns validation errors.

## 9. Database Configuration

The application connects to a local MySQL database using environment-based credentials.

Hibernate schema management is configured using:

spring.jpa.hibernate.ddl-auto=update

This allows Hibernate to update the database schema based on entity changes during development.

**Migration note:** A dedicated version-controlled migration tool such as Flyway or Liquibase is a recommended future improvement.

## 10. Security and Design Considerations

- Protected API endpoints require authentication.
- Role-based authorization controls sensitive operations.
- Passwords are hashed rather than stored as plain text.
- Database credentials are not hardcoded in the application configuration.
- Backend validation helps maintain data integrity.
- Audit records improve operational traceability.

## 11. Architecture Limitations

- The current application uses a single Spring Boot backend.
- The database is configured for local development.
- Dedicated database migration tooling is not implemented.
- Production infrastructure and monitoring are future improvements.

## 12. Future Architecture Improvements

- Introduce Flyway or Liquibase migrations.
- Add Docker containerization.
- Deploy the application to cloud infrastructure.
- Introduce monitoring and centralized logging.
- Improve scalability for larger workloads.
- Add automated database backup procedures.

---

**Project:** B2B Order Management System  
**Repository:** https://github.com/Tohif6005/B2B_Order_Management
