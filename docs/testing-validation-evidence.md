# B2B Order Management System
## Testing and Validation Evidence

**Project Author:** Tohif Shaikh
**Organization:** Arrowstack

## 1. Testing Objective

The objective is to verify business operations, input validation, role-based access and backend service behavior.

## 2. Automated Testing

Frameworks: JUnit 5 and Mockito.

| Test Class | Tests | Passed | Failed |
|---|---:|---:|---:|
| B2bOrderManagementApplicationTests | 1 | 1 | 0 |
| CustomerServiceTest | 6 | 6 | 0 |
| ProductServiceTest | 7 | 7 | 0 |
| OrderServiceTest | 7 | 7 | 0 |
| **Total** | **21** | **21** | **0** |

## 3. Test Scenarios

### Customer Service
- Retrieve all customers.
- Retrieve customer by ID.
- Save, update and delete customers.
- Handle customer not found.

### Product Service
- Retrieve, save, update and delete products.
- Update product stock.
- Reject invalid stock quantity.

### Order Service
- Create and retrieve orders.
- Handle insufficient stock.
- Update order status.
- Restore stock when an order is cancelled.
- Delete orders.

## 4. Full Test Suite

Command:

`.\mvnw.cmd clean test`

Final result:
- Total tests: 21
- Passed: 21
- Failures: 0
- Errors: 0
- Skipped: 0

**Result: PASS**

## 5. Backend Validation

| Scenario | Expected | Observed |
|---|---|---|
| Invalid customer email and phone | HTTP 400 | HTTP 400 |
| Negative product price and quantity | HTTP 400 | HTTP 400 |
| Invalid order IDs and quantity | HTTP 400 | HTTP 400 |
| Invalid order status | HTTP 400 | HTTP 400 |

## 6. Role-Based Access Testing

- Admin can access Audit Logs.
- Employee does not see the Audit Logs navigation.
- Employee receives HTTP 403 when accessing the protected Audit Logs API.

**Result: PASS**

## 7. Audit Log Verification

Verified activities:
- Customer creation.
- Product creation.
- Order creation.
- Order update.
- Order status update.
- Order deletion.

**Result: PASS**

## 8. Evidence Files

- `dashboard.png`
- `customers.png`
- `products.png`
- `orders.png`
- `audit-logs.png`
- Backend test reports: `backend/target/surefire-reports/`

## 9. Known Testing Limitations

- Automated tests primarily cover backend services.
- Browser-based end-to-end automation is not included.
- Performance and load testing have not been performed.
- Production deployment testing has not been performed.

## 10. Conclusion

The backend automated test suite completed with 21 passing tests and no failures or errors. Manual validation, role-based access checks and audit log verification also passed in the tested scenarios.

**GitHub:** https://github.com/Tohif6005/B2B_Order_Management
