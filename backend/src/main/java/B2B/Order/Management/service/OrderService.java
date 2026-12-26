
package B2B.Order.Management.service;

import B2B.Order.Management.dto.CreateOrderRequest;
import B2B.Order.Management.dto.OrderResponse;
import B2B.Order.Management.entity.*;
import B2B.Order.Management.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

@Service
public class OrderService {

    private final CustomerOrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;

    public OrderService(
            CustomerOrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            CustomerRepository customerRepository,
            ProductRepository productRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.customerRepository = customerRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {

        if (request.getCustomerId() == null ||
                request.getItems() == null ||
                request.getItems().isEmpty()) {
            throw new RuntimeException(
                    "Customer and products are required");
        }

        Customer customer = customerRepository
                .findById(request.getCustomerId())
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));

        // Validate all products and stock before creating the order
        List<Product> products = new ArrayList<>();

        for (CreateOrderRequest.OrderItemRequest itemRequest
                : request.getItems()) {

            if (itemRequest.getProductId() == null ||
                    itemRequest.getQuantity() == null ||
                    itemRequest.getQuantity() <= 0) {
                throw new RuntimeException(
                        "Invalid product or quantity");
            }

            Product product = productRepository
                    .findById(itemRequest.getProductId())
                    .orElseThrow(() ->
                            new RuntimeException("Product not found"));

            if (product.getQuantity() == null ||
                    product.getQuantity() < itemRequest.getQuantity()) {
                throw new RuntimeException(
                        "Insufficient stock for product: "
                                + product.getName());
            }

            products.add(product);
        }

        CustomerOrder order = new CustomerOrder();
        order.setCustomer(customer);
        order.setStatus("PENDING");
        order.setTotalAmount(0.0);

        order = orderRepository.save(order);

        double total = 0.0;
        List<OrderItem> savedItems = new ArrayList<>();

        for (int i = 0; i < request.getItems().size(); i++) {

            CreateOrderRequest.OrderItemRequest itemRequest =
                    request.getItems().get(i);

            Product product = products.get(i);

            double price = product.getPrice();
            int requestedQuantity = itemRequest.getQuantity();

            double lineTotal = price * requestedQuantity;

            // Reduce available stock
            product.setQuantity(
                    product.getQuantity() - requestedQuantity);

            productRepository.save(product);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(requestedQuantity);
            item.setUnitPrice(price);
            item.setLineTotal(lineTotal);

            savedItems.add(item);
            total += lineTotal;
        }

        orderItemRepository.saveAll(savedItems);

        order.setTotalAmount(total);
        orderRepository.save(order);

        return convertToResponse(order, savedItems);
    }
    @Transactional
public OrderResponse updateOrder(Long id, CreateOrderRequest request) {

    CustomerOrder order = orderRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Order not found"));

    if ("CANCELLED".equalsIgnoreCase(order.getStatus())) {
        throw new RuntimeException("Cancelled order cannot be edited");
    }

    if (request.getCustomerId() == null ||
            request.getItems() == null ||
            request.getItems().isEmpty()) {
        throw new RuntimeException("Customer and products are required");
    }

    Customer customer = customerRepository
            .findById(request.getCustomerId())
            .orElseThrow(() ->
                    new RuntimeException("Customer not found"));

    List<OrderItem> oldItems =
            orderItemRepository.findByOrderId(id);

    // Restore old stock temporarily
    for (OrderItem item : oldItems) {
        Product product = item.getProduct();

        product.setQuantity(
                product.getQuantity() + item.getQuantity());
    }

    // Calculate total requested quantity per product
    Map<Long, Integer> requestedQuantities = new HashMap<>();

    for (CreateOrderRequest.OrderItemRequest itemRequest
            : request.getItems()) {

        if (itemRequest.getProductId() == null ||
                itemRequest.getQuantity() == null ||
                itemRequest.getQuantity() <= 0) {
            throw new RuntimeException("Invalid product or quantity");
        }

        requestedQuantities.merge(
                itemRequest.getProductId(),
                itemRequest.getQuantity(),
                Integer::sum
        );
    }

    Map<Long, Product> products = new HashMap<>();

    // Validate available stock
    for (Map.Entry<Long, Integer> entry
            : requestedQuantities.entrySet()) {

        Product product = productRepository
                .findById(entry.getKey())
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (product.getQuantity() < entry.getValue()) {
            throw new RuntimeException(
                    "Insufficient stock for product: "
                            + product.getName());
        }

        products.put(product.getId(), product);
    }

    // Deduct new stock
    for (Map.Entry<Long, Integer> entry
            : requestedQuantities.entrySet()) {

        Product product = products.get(entry.getKey());

        product.setQuantity(
                product.getQuantity() - entry.getValue());

        productRepository.save(product);
    }

    // Create updated order items
    List<OrderItem> newItems = new ArrayList<>();
    double total = 0.0;

    for (CreateOrderRequest.OrderItemRequest itemRequest
            : request.getItems()) {

        Product product = products.get(itemRequest.getProductId());

        double price = product.getPrice();
        int quantity = itemRequest.getQuantity();
        double lineTotal = price * quantity;

        OrderItem item = new OrderItem();
        item.setOrder(order);
        item.setProduct(product);
        item.setQuantity(quantity);
        item.setUnitPrice(price);
        item.setLineTotal(lineTotal);

        newItems.add(item);
        total += lineTotal;
    }

    // Replace old order items
    orderItemRepository.deleteAll(oldItems);
    orderItemRepository.saveAll(newItems);

    order.setCustomer(customer);
    order.setTotalAmount(total);

    orderRepository.save(order);

    return convertToResponse(order, newItems);
}

    public List<OrderResponse> getAllOrders() {

        List<OrderResponse> responses = new ArrayList<>();

        for (CustomerOrder order : orderRepository.findAll()) {
            List<OrderItem> items =
                    orderItemRepository.findByOrderId(order.getId());

            responses.add(convertToResponse(order, items));
        }

        return responses;
    }

    public OrderResponse getOrderById(Long id) {

        CustomerOrder order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        List<OrderItem> items =
                orderItemRepository.findByOrderId(id);

        return convertToResponse(order, items);
    }

    @Transactional
public OrderResponse updateOrderStatus(Long id, String status) {

    CustomerOrder order = orderRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Order not found"));

    if (status == null ||
            !List.of("PENDING", "PROCESSING",
                    "COMPLETED", "CANCELLED")
                    .contains(status.toUpperCase())) {
        throw new RuntimeException("Invalid order status");
    }

    String newStatus = status.toUpperCase();
    String currentStatus = order.getStatus();

    // Cancelled order cannot be reactivated
    if ("CANCELLED".equalsIgnoreCase(currentStatus)
            && !newStatus.equals("CANCELLED")) {
        throw new RuntimeException(
                "Cancelled order cannot be reactivated");
    }

    // Restore stock only on first cancellation
    if ("CANCELLED".equals(newStatus)
            && !"CANCELLED".equalsIgnoreCase(currentStatus)) {

        List<OrderItem> items =
                orderItemRepository.findByOrderId(id);

        for (OrderItem item : items) {
            Product product = item.getProduct();

            product.setQuantity(
                    product.getQuantity() + item.getQuantity());

            productRepository.save(product);
        }
    }

    order.setStatus(newStatus);
    orderRepository.save(order);

    return getOrderById(id);
}

    @Transactional
public void deleteOrder(Long id) {

    CustomerOrder order = orderRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Order not found"));

    List<OrderItem> items =
            orderItemRepository.findByOrderId(id);

    // Restore stock only if order was not already cancelled
    if (!"CANCELLED".equalsIgnoreCase(order.getStatus())) {

        for (OrderItem item : items) {
            Product product = item.getProduct();

            product.setQuantity(
                    product.getQuantity() + item.getQuantity());

            productRepository.save(product);
        }
    }

    orderItemRepository.deleteAll(items);
    orderRepository.delete(order);
}

    private OrderResponse convertToResponse(
            CustomerOrder order, List<OrderItem> items) {

        OrderResponse response = new OrderResponse();

        response.setId(order.getId());
        response.setCustomerName(order.getCustomer().getName());
        response.setOrderDate(order.getOrderDate());
        response.setStatus(order.getStatus());
        response.setTotalAmount(order.getTotalAmount());

        List<OrderResponse.OrderItemResponse> itemResponses =
                new ArrayList<>();

        for (OrderItem item : items) {

            OrderResponse.OrderItemResponse itemResponse =
                    new OrderResponse.OrderItemResponse();

            itemResponse.setProductId(item.getProduct().getId());
            itemResponse.setProductName(item.getProduct().getName());
            itemResponse.setQuantity(item.getQuantity());
            itemResponse.setUnitPrice(item.getUnitPrice());
            itemResponse.setLineTotal(item.getLineTotal());

            itemResponses.add(itemResponse);
        }

        response.setItems(itemResponses);

        return response;
    }
}
