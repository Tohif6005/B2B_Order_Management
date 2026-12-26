package B2B.Order.Management.controller;

import B2B.Order.Management.dto.UpdateStockRequest;
import B2B.Order.Management.entity.Product;
import B2B.Order.Management.service.ProductService;
import B2B.Order.Management.service.AuditLogService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final AuditLogService auditLogService;

    public ProductController(
            ProductService productService,
            AuditLogService auditLogService) {
        this.productService = productService;
        this.auditLogService = auditLogService;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(
            @PathVariable Long id) {

        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Product addProduct(@Valid @RequestBody Product product) {

        Product savedProduct =
                productService.saveProduct(product);

        auditLogService.logAction(
                "CREATE", "PRODUCT",
                savedProduct.getId(), "Product created"
        );

        return savedProduct;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody Product product) {

        try {
            Product updatedProduct =
                    productService.updateProduct(id, product);

            auditLogService.logAction(
                    "UPDATE", "PRODUCT",
                    id, "Product updated"
            );

            return ResponseEntity.ok(updatedProduct);

        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/stock")
    public ResponseEntity<Product> updateStock(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStockRequest request) {

        try {
            Product updatedProduct =
                    productService.updateStock(
                            id, request.getQuantity());

            auditLogService.logAction(
                    "STOCK_UPDATE", "PRODUCT",
                    id, "Product stock updated"
            );

            return ResponseEntity.ok(updatedProduct);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(
            @PathVariable Long id) {

        if (productService.getProductById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        productService.deleteProduct(id);

        auditLogService.logAction(
                "DELETE", "PRODUCT",
                id, "Product deleted"
        );

        return ResponseEntity.noContent().build();
    }
}