package B2B.Order.Management;

import B2B.Order.Management.entity.Customer;
import B2B.Order.Management.repository.CustomerRepository;
import B2B.Order.Management.service.CustomerService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @InjectMocks
    private CustomerService customerService;

    @Test
    void getAllCustomersTest() {

        when(customerRepository.findAll())
                .thenReturn(List.of(new Customer()));

        List<Customer> customers =
                customerService.getAllCustomers();

        assertEquals(1, customers.size());

        verify(customerRepository).findAll();
    }

    @Test
    void getCustomerByIdTest() {

        Customer customer = new Customer();

        when(customerRepository.findById(1L))
                .thenReturn(Optional.of(customer));

        Optional<Customer> result =
                customerService.getCustomerById(1L);

        assertTrue(result.isPresent());
        assertEquals(customer, result.get());

        verify(customerRepository).findById(1L);
    }

    @Test
    void saveCustomerTest() {

        Customer customer = new Customer();

        when(customerRepository.save(customer))
                .thenReturn(customer);

        Customer result =
                customerService.saveCustomer(customer);

        assertNotNull(result);
        assertEquals(customer, result);

        verify(customerRepository).save(customer);
    }

    @Test
    void updateCustomerTest() {

        Customer existingCustomer = new Customer();

        Customer updatedCustomer = new Customer();
        updatedCustomer.setName("Updated Customer");
        updatedCustomer.setEmail("updated@example.com");
        updatedCustomer.setPhone("9876543210");
        updatedCustomer.setAddress("Updated Address");

        when(customerRepository.findById(1L))
                .thenReturn(Optional.of(existingCustomer));

        when(customerRepository.save(existingCustomer))
                .thenReturn(existingCustomer);

        Customer result = customerService.updateCustomer(
                1L, updatedCustomer
        );

        assertEquals("Updated Customer", result.getName());
        assertEquals("updated@example.com", result.getEmail());
        assertEquals("9876543210", result.getPhone());
        assertEquals("Updated Address", result.getAddress());

        verify(customerRepository).save(existingCustomer);
    }

    @Test
    void deleteCustomerTest() {

        customerService.deleteCustomer(1L);

        verify(customerRepository).deleteById(1L);
    }

    @Test
    void updateCustomerNotFoundTest() {

        when(customerRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(
                RuntimeException.class,
                () -> customerService.updateCustomer(
                        99L, new Customer()
                )
        );

        verify(customerRepository, never())
                .save(any(Customer.class));
    }
}