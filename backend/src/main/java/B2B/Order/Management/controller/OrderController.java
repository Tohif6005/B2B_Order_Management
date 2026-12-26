package B2B.Order.Management.controller;

import B2B.Order.Management.dto.CreateOrderRequest;
import B2B.Order.Management.dto.OrderResponse;
import B2B.Order.Management.dto.UpdateOrderStatusRequest;
import B2B.Order.Management.service.OrderService;
import B2B.Order.Management.service.AuditLogService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final AuditLogService auditLogService;

    public OrderController(
            OrderService orderService,
            AuditLogService auditLogService) {
        this.orderService = orderService;
        this.auditLogService = auditLogService;
    }

    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody CreateOrderRequest request) {

        OrderResponse savedOrder = orderService.createOrder(request);

        auditLogService.logAction(
                "CREATE", "ORDER", savedOrder.getId(), "Order created"
        );

        return ResponseEntity.ok(savedOrder);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrderResponse> updateOrder(
            @PathVariable Long id,
            @Valid @RequestBody CreateOrderRequest request) {

        OrderResponse updatedOrder = orderService.updateOrder(id, request);

        auditLogService.logAction(
                "UPDATE", "ORDER", id, "Order updated"
        );

        return ResponseEntity.ok(updatedOrder);
    }

   @PutMapping("/{id}/status")
public ResponseEntity<OrderResponse> updateOrderStatus(
        @PathVariable Long id,
        @Valid @RequestBody UpdateOrderStatusRequest request) {

        OrderResponse updatedOrder = orderService.updateOrderStatus(
                id, request.getStatus()
        );

        auditLogService.logAction(
                "STATUS_UPDATE", "ORDER", id, "Order status updated"
        );

        return ResponseEntity.ok(updatedOrder);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(
            @PathVariable Long id) {

        orderService.deleteOrder(id);

        auditLogService.logAction(
                "DELETE", "ORDER", id, "Order deleted"
        );

        return ResponseEntity.noContent().build();
    }
}