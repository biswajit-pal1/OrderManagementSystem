package com.example.OrderManagement.service;

import com.example.OrderManagement.model.Order;
import com.example.OrderManagement.repository.OrderRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class OrderStatusScheduler {

    private final OrderRepository orderRepository;

    public OrderStatusScheduler(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Scheduled(fixedRate = 30 * 1000)
    public void updateOrderStatuses() {
        Instant now = Instant.now();

        List<Order> confirmedOrders = orderRepository.findByStatus(Order.OrderStatus.CONFIRMED);
        for (Order order : confirmedOrders) {
            if (order.getCreatedAt().plus(3, ChronoUnit.MINUTES).isBefore(now)) {
                order.setStatus(Order.OrderStatus.SHIPPED);
                order.setShippedAt(Instant.now());
                orderRepository.save(order);
                System.out.println("Order " + order.getId() + " status updated to SHIPPED");
            }
        }

        List<Order> shippedOrders = orderRepository.findByStatus(Order.OrderStatus.SHIPPED);
        for (Order order : shippedOrders) {
            Instant referenceTime = order.getShippedAt() != null ? order.getShippedAt() : order.getCreatedAt();
            if (referenceTime.plus(3, ChronoUnit.MINUTES).isBefore(now)) {
                order.setStatus(Order.OrderStatus.DELIVERED);
                order.setDeliveredAt(Instant.now());
                orderRepository.save(order);
                System.out.println("Order " + order.getId() + " status updated to DELIVERED");
            }
        }
    }
}

