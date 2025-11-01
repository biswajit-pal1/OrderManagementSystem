package com.example.OrderManagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "orders")
public class Order {
    @Id
    private String id;
    private String buyerId;
    private List<OrderItem> items;
    private double totalAmount;
    private OrderStatus status;
    private Instant createdAt;
    private Instant shippedAt;
    private Instant deliveredAt;
    private Address address;


    public enum OrderStatus {
        CONFIRMED, SHIPPED, DELIVERED, CANCELLED
    }
}
