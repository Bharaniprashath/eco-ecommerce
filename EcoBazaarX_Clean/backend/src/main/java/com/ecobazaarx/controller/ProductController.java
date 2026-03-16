package com.ecobazaarx.controller;

import com.ecobazaarx.dto.ProductRequest;
import com.ecobazaarx.model.Product;
import com.ecobazaarx.model.User;
import com.ecobazaarx.repository.UserRepository;
import com.ecobazaarx.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ProductController {

    private final ProductService productService;
    private final UserRepository userRepository;

    public ProductController(ProductService productService, UserRepository userRepository) {
        this.productService = productService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody ProductRequest request) {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username = ((UserDetails) principal).getUsername();
        User user = userRepository.findByUsername(username).orElseThrow();

        return ResponseEntity.ok(productService.createProduct(request, user.getId()));
    }

    @GetMapping("/{id}/green-alternative")
    public ResponseEntity<Product> getGreenAlternative(@PathVariable Long id) {
        Product alternative = productService.getGreenAlternative(id);
        if (alternative == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(alternative);
    }
}
