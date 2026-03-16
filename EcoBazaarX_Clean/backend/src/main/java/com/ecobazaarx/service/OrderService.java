package com.ecobazaarx.service;

import com.ecobazaarx.dto.OrderResponse;
import com.ecobazaarx.model.CartItem;
import com.ecobazaarx.model.Order;
import com.ecobazaarx.model.OrderItem;
import com.ecobazaarx.model.User;
import com.ecobazaarx.repository.OrderRepository;
import com.ecobazaarx.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartService cartService;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository, CartService cartService, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.cartService = cartService;
        this.userRepository = userRepository;
    }

    @Transactional
    public OrderResponse processCheckout(Long userId) {
        List<CartItem> cartItems = cartService.getCartItems(userId);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        User user = userRepository.findById(userId).orElseThrow();

        double totalAmount = 0;
        double totalCarbonFootprint = 0;

        Order order = Order.builder()
                .user(user)
                .status(Order.OrderStatus.PENDING)
                .build();

        for (CartItem item : cartItems) {
            double itemPrice = item.getProduct().getPrice();
            double itemCarbon = item.getProduct().getCarbonFootprintKg();

            totalAmount += itemPrice * item.getQuantity();
            totalCarbonFootprint += itemCarbon * item.getQuantity();

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .product(item.getProduct())
                    .quantity(item.getQuantity())
                    .priceAtPurchase(itemPrice)
                    .carbonAtPurchase(itemCarbon)
                    .build();

            order.getItems().add(orderItem);
        }

        order.setTotalAmount(totalAmount);
        order.setTotalCarbonFootprint(totalCarbonFootprint);

        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(userId);

        return new OrderResponse(
                savedOrder.getId(),
                savedOrder.getTotalAmount(),
                savedOrder.getTotalCarbonFootprint(),
                savedOrder.getStatus().name(),
                savedOrder.getCreatedAt()
        );
    }

    public List<OrderResponse> getOrderHistory(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(o -> new OrderResponse(o.getId(), o.getTotalAmount(), o.getTotalCarbonFootprint(), o.getStatus().name(), o.getCreatedAt()))
                .collect(Collectors.toList());
    }
}
