package B2B.Order.Management.controller;

import B2B.Order.Management.entity.Customer;
import B2B.Order.Management.service.CustomerService;
import B2B.Order.Management.service.AuditLogService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService customerService;
    private final AuditLogService auditLogService;

    public CustomerController(
            CustomerService customerService,
            AuditLogService auditLogService) {
        this.customerService = customerService;
        this.auditLogService = auditLogService;
    }

    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        return customerService.getCustomerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Customer addCustomer(@Valid @RequestBody Customer customer) {

        Customer savedCustomer =
                customerService.saveCustomer(customer);

        auditLogService.logAction(
                "CREATE",
                "CUSTOMER",
                savedCustomer.getId(),
                "Customer created"
        );

        return savedCustomer;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(
            @PathVariable Long id,
            @Valid @RequestBody Customer customer) {

        try {
            Customer updatedCustomer =
                    customerService.updateCustomer(id, customer);

            auditLogService.logAction(
                    "UPDATE",
                    "CUSTOMER",
                    id,
                    "Customer updated"
            );

            return ResponseEntity.ok(updatedCustomer);

        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {

        if (customerService.getCustomerById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        customerService.deleteCustomer(id);

        auditLogService.logAction(
                "DELETE",
                "CUSTOMER",
                id,
                "Customer deleted"
        );

        return ResponseEntity.noContent().build();
    }
}