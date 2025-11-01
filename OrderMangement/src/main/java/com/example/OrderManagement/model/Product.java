package com.example.OrderManagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    private String sellerId; // User.id
    private String name;
    private String description;
    private double price;
    private int stock;
    private String imageUrl;
    private String imagePublicId;
}
