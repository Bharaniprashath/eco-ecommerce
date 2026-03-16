package com.ecobazaarx.repository;

import com.ecobazaarx.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findBySellerId(Long sellerId);
    
    // For green alternatives
    List<Product> findByCategoryAndCarbonFootprintKgLessThanOrderByCarbonFootprintKgAsc(String category, Double maxFootprint);
}
