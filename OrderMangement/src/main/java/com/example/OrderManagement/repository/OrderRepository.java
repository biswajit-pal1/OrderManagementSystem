package com.example.OrderManagement.repository;

import com.example.OrderManagement.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface OrderRepository extends MongoRepository<Order, String> {
    List<Order> findByBuyerId(String buyerId);
    List<Order> findByStatus(Order.OrderStatus status);
}

