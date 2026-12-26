package B2B.Order.Management;

import B2B.Order.Management.entity.Product;
import B2B.Order.Management.repository.ProductRepository;
import B2B.Order.Management.service.ProductService;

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
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductService productService;

    @Test
    void getAllProductsTest() {

        when(productRepository.findAll())
                .thenReturn(List.of(new Product()));

        List<Product> products = productService.getAllProducts();

        assertEquals(1, products.size());
        verify(productRepository).findAll();
    }

    @Test
    void getProductByIdTest() {

        Product product = new Product();

        when(productRepository.findById(1L))
                .thenReturn(Optional.of(product));

        Optional<Product> result = productService.getProductById(1L);

        assertTrue(result.isPresent());
        assertEquals(product, result.get());

        verify(productRepository).findById(1L);
    }

    @Test
    void saveProductTest() {

        Product product = new Product();

        when(productRepository.save(product))
                .thenReturn(product);

        Product result = productService.saveProduct(product);

        assertNotNull(result);
        assertEquals(product, result);

        verify(productRepository).save(product);
    }

    @Test
    void updateProductTest() {

        Product existingProduct = new Product();

        Product updatedProduct = new Product();
        updatedProduct.setName("Updated Product");
        updatedProduct.setDescription("Updated Description");
        updatedProduct.setPrice(500.0);
        updatedProduct.setQuantity(20);
        updatedProduct.setCategory("Electronics");

        when(productRepository.findById(1L))
                .thenReturn(Optional.of(existingProduct));

        when(productRepository.save(existingProduct))
                .thenReturn(existingProduct);

        Product result = productService.updateProduct(
                1L, updatedProduct
        );

        assertEquals("Updated Product", result.getName());
        assertEquals("Updated Description", result.getDescription());
        assertEquals(500.0, result.getPrice());
        assertEquals(20, result.getQuantity());
        assertEquals("Electronics", result.getCategory());

        verify(productRepository).save(existingProduct);
    }

    @Test
    void updateStockTest() {

        Product product = new Product();

        when(productRepository.findById(1L))
                .thenReturn(Optional.of(product));

        when(productRepository.save(product))
                .thenReturn(product);

        Product result = productService.updateStock(1L, 50);

        assertEquals(50, result.getQuantity());

        verify(productRepository).save(product);
    }

    @Test
    void updateStockInvalidQuantityTest() {

        assertThrows(
                RuntimeException.class,
                () -> productService.updateStock(1L, -5)
        );

        verify(productRepository, never())
                .findById(anyLong());
    }

    @Test
    void deleteProductTest() {

        productService.deleteProduct(1L);

        verify(productRepository).deleteById(1L);
    }
}