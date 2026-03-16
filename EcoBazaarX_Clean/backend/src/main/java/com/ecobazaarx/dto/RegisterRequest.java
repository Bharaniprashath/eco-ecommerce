package com.ecobazaarx.dto;

import com.ecobazaarx.model.Role;

public record RegisterRequest(String username, String password, Role role) {}
