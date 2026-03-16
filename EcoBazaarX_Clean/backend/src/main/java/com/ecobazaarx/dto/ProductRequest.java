package com.ecobazaarx.dto;

public record ProductRequest(
    String name,
    String description,
    Double price,
    String imageUrl,
    String category,
    Integer ecoRating,
    Double carbonFootprintKg
) {}
