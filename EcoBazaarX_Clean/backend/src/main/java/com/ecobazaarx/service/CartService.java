package com.ecobazaarx.service;

import com.ecobazaarx.dto.CartItemRequest;
import com.ecobazaarx.model.CartItem;
import com.ecobazaarx.model.Product;
import com.ecobazaarx.model.User;
import com.ecobazaarx.repository.CartItemRepository;
import com.ecobazaarx.repository.ProductRepository;
import com.ecobazaarx.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(CartItemRepository cartItemRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public List<CartItem> getCartItems(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    public CartItem addItemToCart(Long userId, CartItemRequest request) {
        User user = userRepository.findById(userId).orElseThrow();
        Product product = productRepository.findById(request.productId()).orElseThrow();

        Optional<CartItem> existingItemOptional = cartItemRepository.findByUserIdAndProductId(userId, request.productId());

        if (existingItemOptional.isPresent()) {
            CartItem existingItem = existingItemOptional.get();
            existingItem.setQuantity(existingItem.getQuantity() + request.quantity());
            return cartItemRepository.save(existingItem);
        }

        CartItem newItem = CartItem.builder()
                .user(user)
                .product(product)
                .quantity(request.quantity())
                .build();

        return cartItemRepository.save(newItem);
    }

    @Transactional
    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }
}
