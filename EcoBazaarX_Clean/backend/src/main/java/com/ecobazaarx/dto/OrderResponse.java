package com.ecobazaarx.dto;

import java.time.LocalDateTime;

public record OrderResponse(
    Long id,
    Double totalAmount,
    Double totalCarbonFootprint,
    String status,
    LocalDateTime createdAt
) {}
