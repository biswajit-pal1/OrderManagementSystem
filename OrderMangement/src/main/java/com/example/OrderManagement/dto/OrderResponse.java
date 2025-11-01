package com.example.OrderManagement.dto;

import com.example.OrderManagement.model.Address;
import com.example.OrderManagement.model.OrderItem;
import lombok.Data;

import java.time.Instant;
import java.util.List;

@Data
public class OrderResponse {
    private String id;
    private String buyerId;
    private List<OrderItem> items;
    private double totalAmount;
    private String status;
    private Instant createdAt;
    private Instant shippedAt;
    private Instant deliveredAt;
    private Address address;
}
