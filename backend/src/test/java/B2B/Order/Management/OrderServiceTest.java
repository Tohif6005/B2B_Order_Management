
package B2B.Order.Management;

import B2B.Order.Management.dto.CreateOrderRequest;
import B2B.Order.Management.dto.OrderResponse;
import B2B.Order.Management.entity.*;
import B2B.Order.Management.repository.*;

import B2B.Order.Management.service.OrderService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private CustomerOrderRepository orderRepository;

    @Mock
    private OrderItemRepository orderItemRepository;

    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private OrderService orderService;

    private Customer createCustomer() {
        Customer customer = new Customer();
        customer.setId(1L);
        customer.setName("Test Customer");
        return customer;
    }

    private Product createProduct() {
        Product product = new Product();
        product.setId(1L);
        product.setName("Laptop");
        product.setPrice(500.0);
        product.setQuantity(10);
        return product;
    }

    private CreateOrderRequest createRequest() {
        CreateOrderRequest request = new CreateOrderRequest();
        request.setCustomerId(1L);

        CreateOrderRequest.OrderItemRequest item =
                new CreateOrderRequest.OrderItemRequest();

        item.setProductId(1L);
        item.setQuantity(2);

        request.setItems(List.of(item));
        return request;
    }

    @Test
    void createOrderTest() {

        Customer customer = createCustomer();
        Product product = createProduct();

        when(customerRepository.findById(1L))
                .thenReturn(Optional.of(customer));

        when(productRepository.findById(1L))
                .thenReturn(Optional.of(product));

        when(orderRepository.save(any(CustomerOrder.class)))
                .thenAnswer(invocation -> {
                    CustomerOrder order = invocation.getArgument(0);
                    order.setId(1L);
                    return order;
                });

        when(orderItemRepository.saveAll(anyList()))
                .thenAnswer(invocation -> invocation.getArgument(0));

        OrderResponse response =
                orderService.createOrder(createRequest());

        assertEquals("Test Customer", response.getCustomerName());
        assertEquals(1000.0, response.getTotalAmount());
        assertEquals(8, product.getQuantity());

        verify(orderRepository, times(2))
                .save(any(CustomerOrder.class));

        verify(orderItemRepository).saveAll(anyList());
    }

    @Test
    void createOrderInsufficientStockTest() {

        Customer customer = createCustomer();
        Product product = createProduct();
        product.setQuantity(1);

        when(customerRepository.findById(1L))
                .thenReturn(Optional.of(customer));

        when(productRepository.findById(1L))
                .thenReturn(Optional.of(product));

        assertThrows(RuntimeException.class,
                () -> orderService.createOrder(createRequest()));

        verify(orderRepository, never())
                .save(any(CustomerOrder.class));
    }

    @Test
    void getOrderByIdTest() {

        CustomerOrder order = new CustomerOrder();
        order.setId(1L);
        order.setCustomer(createCustomer());
        order.setStatus("PENDING");
        order.setTotalAmount(1000.0);

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        when(orderItemRepository.findByOrderId(1L))
                .thenReturn(List.of());

        OrderResponse response = orderService.getOrderById(1L);

        assertEquals(1L, response.getId());
        assertEquals("Test Customer", response.getCustomerName());
    }

    @Test
    void getAllOrdersTest() {

        CustomerOrder order = new CustomerOrder();
        order.setId(1L);
        order.setCustomer(createCustomer());
        order.setStatus("PENDING");
        order.setTotalAmount(500.0);

        when(orderRepository.findAll())
                .thenReturn(List.of(order));

        when(orderItemRepository.findByOrderId(1L))
                .thenReturn(List.of());

        List<OrderResponse> responses = orderService.getAllOrders();

        assertEquals(1, responses.size());
        assertEquals(1L, responses.get(0).getId());
    }

    @Test
    void updateOrderStatusTest() {

        CustomerOrder order = new CustomerOrder();
        order.setId(1L);
        order.setCustomer(createCustomer());
        order.setStatus("PENDING");

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        when(orderItemRepository.findByOrderId(1L))
                .thenReturn(List.of());

        OrderResponse response =
                orderService.updateOrderStatus(1L, "PROCESSING");

        assertEquals("PROCESSING", response.getStatus());
        verify(orderRepository).save(order);
    }

    @Test
    void cancelOrderRestoresStockTest() {

        CustomerOrder order = new CustomerOrder();
        order.setId(1L);
        order.setCustomer(createCustomer());
        order.setStatus("PENDING");

        Product product = createProduct();
        product.setQuantity(5);

        OrderItem item = new OrderItem();
        item.setProduct(product);
        item.setQuantity(2);

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        when(orderItemRepository.findByOrderId(1L))
                .thenReturn(List.of(item));

        OrderResponse response =
                orderService.updateOrderStatus(1L, "CANCELLED");

        assertEquals("CANCELLED", response.getStatus());
        assertEquals(7, product.getQuantity());

        verify(productRepository).save(product);
    }

    @Test
    void deleteOrderTest() {

        CustomerOrder order = new CustomerOrder();
        order.setId(1L);
        order.setStatus("PENDING");

        Product product = createProduct();
        product.setQuantity(5);

        OrderItem item = new OrderItem();
        item.setProduct(product);
        item.setQuantity(2);

        when(orderRepository.findById(1L))
                .thenReturn(Optional.of(order));

        when(orderItemRepository.findByOrderId(1L))
                .thenReturn(List.of(item));

        orderService.deleteOrder(1L);

        assertEquals(7, product.getQuantity());

        verify(orderItemRepository).deleteAll(List.of(item));
        verify(orderRepository).delete(order);
    }
}
