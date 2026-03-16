package com.ecobazaarx.service;

import com.ecobazaarx.dto.ProductRequest;
import com.ecobazaarx.model.Product;
import com.ecobazaarx.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product createProduct(ProductRequest request, Long sellerId) {
        Product product = Product.builder()
                .name(request.name())
                .description(request.description())
                .price(request.price())
                .imageUrl(request.imageUrl())
                .category(request.category())
                .ecoRating(request.ecoRating())
                .carbonFootprintKg(request.carbonFootprintKg())
                .sellerId(sellerId)
                .build();

        return productRepository.save(product);
    }

    public Product getGreenAlternative(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getCarbonFootprintKg() < 3.0) {
            return null; // Already low footprint
        }

        List<Product> alternatives = productRepository
                .findByCategoryAndCarbonFootprintKgLessThanOrderByCarbonFootprintKgAsc(
                        product.getCategory(), product.getCarbonFootprintKg() - 0.5);

        if (alternatives.isEmpty()) {
            return null;
        }

        // Return the one with the lowest carbon footprint
        return alternatives.get(0);
    }
}
