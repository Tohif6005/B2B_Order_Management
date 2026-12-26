# B2B Order Management System
## Technical Decision Log

**Project Author:** Tohif Shaikh
**Organization:** Arrowstack

---

## Decision 1: Technology Stack

**Decision:** React.js, Java Spring Boot and MySQL.

**Reason:** These technologies provide a structured full-stack architecture and support reliable relational data management.

**Trade-off:** The assignment suggested Node.js and PostgreSQL, but the selected stack was accessible and suitable for the project requirements.

## Decision 2: Backend Architecture

**Decision:** Use controllers, services, repositories, entities and DTOs.

**Reason:** Separating responsibilities improves maintainability, readability and testing.

## Decision 3: Authentication

**Decision:** Use Spring Security with session-based authentication and BCrypt password hashing.

**Reason:** This provides authenticated access and protects stored passwords.

**Trade-off:** JWT was suggested, but session-based authentication was selected for this implementation.

## Decision 4: Role-Based Access

**Decision:** Implement ADMIN and EMPLOYEE roles.

**Reason:** Administrative operations and employee activities require different permissions.

## Decision 5: Database

**Decision:** Use MySQL with Spring Data JPA and Hibernate.

**Reason:** Relational storage supports customer, product, order and order-item relationships.

**Trade-off:** Hibernate schema update is used during development. Flyway or Liquibase migration tooling remains a future improvement.

## Decision 6: Input Validation

**Decision:** Use Jakarta Bean Validation and centralized exception handling.

**Reason:** Invalid requests should be rejected consistently by the backend.

## Decision 7: Audit Logging

**Decision:** Maintain audit records for important business operations.

**Reason:** Activity records improve traceability and help administrators review business changes.

## Decision 8: Automated Testing

**Decision:** Use JUnit 5 and Mockito.

**Reason:** Unit testing verifies service-level business logic without requiring every test to access the database.

**Evidence:** 21 automated tests passed with zero failures and zero errors.

## Decision 9: Version Control

**Decision:** Use Git and GitHub.

**Reason:** Version control preserves project history and makes the source code available for review.

**Repository:** https://github.com/Tohif6005/B2B_Order_Management

---

## Future Decisions to Revisit

- Introduce Flyway or Liquibase.
- Evaluate JWT if stateless authentication is required.
- Add Docker for consistent deployment.
- Introduce performance monitoring and load testing.
- Add invoice generation and automated notifications.

---

**Conclusion:** The decisions were made to deliver a maintainable and demonstrable full-stack application using tools accessible during the internship.
