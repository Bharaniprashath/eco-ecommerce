package com.ecobazaarx.controller;

import com.ecobazaarx.dto.OrderResponse;
import com.ecobazaarx.model.User;
import com.ecobazaarx.repository.UserRepository;
import com.ecobazaarx.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class OrderController {

    private final OrderService orderService;
    private final UserRepository userRepository;

    public OrderController(OrderService orderService, UserRepository userRepository) {
        this.orderService = orderService;
        this.userRepository = userRepository;
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username = ((UserDetails) principal).getUsername();
        User user = userRepository.findByUsername(username).orElseThrow();
        return user.getId();
    }

    @PostMapping("/checkout")
    public ResponseEntity<OrderResponse> processCheckout() {
        return ResponseEntity.ok(orderService.processCheckout(getCurrentUserId()));
    }

    @GetMapping("/history")
    public ResponseEntity<List<OrderResponse>> getOrderHistory() {
        return ResponseEntity.ok(orderService.getOrderHistory(getCurrentUserId()));
    }
}
