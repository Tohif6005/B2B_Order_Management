# B2B Order Management System
## Requirements and Acceptance Criteria

**Project Type:** Foundation / Core Industry Task  
**Organization:** Arrowstack  
**Project Author:** Tohif Shaikh  
**Status:** Completed – Initial Implementation  

---

## 1. Project Overview

The B2B Order Management System is a full-stack web application designed for a simulated distributor business. It helps administrators and employees manage customers, products, inventory and customer orders through a centralized platform.

The application provides role-based access, REST API integration, relational database storage, input validation and audit-friendly activity records.

## 2. Business Problem

Managing customer information, product inventory and orders manually can lead to data inconsistencies, limited operational visibility and difficulty tracking business activities.

This project addresses these challenges by providing a centralized digital system for managing the core order management workflow.

## 3. Target Stakeholders

### Primary Stakeholder
- Distributor administrator who manages business operations.

### Other Stakeholders
- Employees who handle customer, product and order activities.
- Business managers who need visibility into order and inventory information.

## 4. Project Objectives

- Centralize customer and product information.
- Simplify order creation and management.
- Support inventory and stock updates.
- Restrict functionality according to user roles.
- Maintain activity records for important operations.
- Improve operational visibility through a dashboard.

## 5. Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | Authentication | Users must log in to access the application. |
| FR-02 | Role-based access | Admin and Employee users have different permissions. |
| FR-03 | Customer management | Authorized users can view and manage customer records. |
| FR-04 | Product management | Authorized users can view and manage product records. |
| FR-05 | Order management | Users can create, view, edit and manage orders according to permissions. |
| FR-06 | Stock management | Product stock quantities can be updated. |
| FR-07 | Dashboard | Display relevant business information. |
| FR-08 | Audit logs | Record important customer, product and order activities. |
| FR-09 | CSV export | Export supported business data. |
| FR-10 | Input validation | Reject invalid customer, product and order inputs. |

## 6. Inputs and Outputs

### Inputs
- User login credentials.
- Customer details.
- Product details, prices and quantities.
- Customer and product selections for orders.
- Order status updates.
- Inventory stock updates.

### Outputs
- Customer and product records.
- Order details and status.
- Updated stock information.
- Dashboard information.
- Audit activity records.
- Exported CSV data.
- Validation and error responses.

## 7. Technical Constraints

- Frontend: React.js and Vite.
- Backend: Java and Spring Boot.
- Database: MySQL.
- API communication: REST APIs.
- Testing: JUnit and Mockito.
- Version control: Git and GitHub.
- Development environment: Windows.

The project uses Spring Boot and MySQL instead of the suggested Node.js and PostgreSQL stack. These are reasonable alternative technologies for the same full-stack requirements.

## 8. Security and Data Integrity

- Authentication is required to access protected resources.
- Role-based authorization restricts administrative operations.
- Passwords are stored using BCrypt hashing.
- Server-side validation checks incoming data.
- Invalid requests return appropriate error responses.
- Important business activities are recorded in audit logs.
- Database credentials are supplied through environment variables.

## 9. Success Metrics

The project is considered successful when:

1. Admin and Employee users can authenticate successfully.
2. Role-based access restrictions work correctly.
3. Customer, product and order workflows operate successfully.
4. Stock updates are reflected in the application.
5. Invalid input is rejected by backend validation.
6. Important activities appear in audit logs.
7. Automated tests execute successfully.
8. The project can be reviewed using its README and GitHub repository.

## 10. Acceptance Criteria

- [x] Authentication and role-based access implemented.
- [x] Customer management implemented.
- [x] Product management implemented.
- [x] Order management implemented.
- [x] Stock management implemented.
- [x] Audit logs implemented.
- [x] REST API integration implemented.
- [x] Backend validation and error handling implemented.
- [x] Automated tests completed.
- [x] README and screenshots prepared.
- [x] Source code uploaded to GitHub.

## 11. Scope Boundaries

### Included
- Admin and Employee access.
- Customer, product and order management.
- Inventory updates.
- Dashboard and CSV export.
- Audit logs and backend validation.

### Not Included in the Current Version
- Online payment gateway.
- Real distributor ERP integration.
- Automated email and SMS notifications.
- Production cloud hosting.
- Dedicated invoice generation workflow.
- Dedicated shopping cart workflow.

## 12. Known Limitations

- The application is currently designed for a simulated distributor environment.
- Production deployment and monitoring are not yet configured.
- Advanced reporting and analytics can be added later.
- Invoice generation and payment processing are outside the current implementation scope.

## 13. Future Improvements

- Add invoice generation and PDF downloads.
- Introduce a dedicated cart workflow.
- Add Docker-based deployment.
- Implement automated notifications.
- Add advanced reporting and analytics.
- Improve monitoring, logging and scalability.
- Introduce database migration tooling.

## 14. Project Outcome

The project delivers a working full-stack B2B order management application with authentication, role-based access, customer and product management, order processing, stock updates, audit logs and automated tests.

The source code, documentation and screenshots are maintained in a GitHub repository for review and demonstration.

**GitHub Repository:**  
https://github.com/Tohif6005/B2B_Order_Management
