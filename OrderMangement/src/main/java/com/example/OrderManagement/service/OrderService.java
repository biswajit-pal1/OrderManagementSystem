package com.example.OrderManagement.service;

import com.example.OrderManagement.dto.CreateOrderRequest;
import com.example.OrderManagement.model.*;
import com.example.OrderManagement.repository.OrderRepository;
import com.example.OrderManagement.repository.ProductRepository;
import org.springframework.data.mongodb.core.FindAndModifyOptions;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private final OrderRepository orderRepo;
    private final ProductRepository productRepo;
    private final MongoTemplate mongoTemplate;

    public OrderService(OrderRepository orderRepo, ProductRepository productRepo, MongoTemplate mongoTemplate) {
        this.orderRepo = orderRepo;
        this.productRepo = productRepo;
        this.mongoTemplate = mongoTemplate;
    }

    public Order createOrder(String buyerId, CreateOrderRequest req) {
        List<OrderItem> items = new ArrayList<>();
        double total = 0.0;
        Map<String, Integer> adjusted = new HashMap<>();

        try {
            for (CreateOrderRequest.Item it : req.getItems()) {
                String pid = it.getProductId();
                int qty = it.getQuantity();

                Query q = Query.query(Criteria.where("_id").is(pid).and("stock").gte(qty));
                Update u = new Update().inc("stock", -qty);
                FindAndModifyOptions options = FindAndModifyOptions.options().returnNew(true);

                Product updated = mongoTemplate.findAndModify(q, u, options, Product.class);
                if (updated == null) {
                    throw new IllegalStateException("Product " + pid + " has insufficient stock or doesn't exist");
                }
                adjusted.put(pid, qty);

                Optional<Product> productOpt = productRepo.findById(pid);
                if (productOpt.isEmpty()) {
                    throw new IllegalStateException("Product " + pid + " not found after update");
                }

                Product product = productOpt.get();
                OrderItem oi = OrderItem.builder()
                        .productId(pid)
                        .productName(product.getName())
                        .price(product.getPrice())
                        .quantity(qty)
                        .build();
                items.add(oi);
                total += product.getPrice() * qty;
            }

            User buyer = mongoTemplate.findById(buyerId, User.class);
            Address address = buyer != null ? buyer.getAddress() : null;

            Order order = Order.builder()
                    .buyerId(buyerId)
                    .items(items)
                    .totalAmount(total)
                    .status(Order.OrderStatus.CONFIRMED)
                    .createdAt(Instant.now())
                    .address(address)
                    .build();

            return orderRepo.save(order);

        } catch (Exception e) {
            adjusted.forEach((pid, qty) -> {
                Query q = Query.query(Criteria.where("_id").is(pid));
                Update u = new Update().inc("stock", qty);
                mongoTemplate.findAndModify(q, u, FindAndModifyOptions.options().returnNew(true), Product.class);
            });
            throw new RuntimeException("Order creation failed: " + e.getMessage(), e);
        }
    }

    public Optional<Order> getById(String id) {
        return orderRepo.findById(id);
    }

    public List<Order> getByBuyer(String buyerId) {
        return orderRepo.findByBuyerId(buyerId);
    }

    public List<Order> listAll() {
        return orderRepo.findAll();
    }

    public Order updateStatus(String orderId, Order.OrderStatus status) {
        Order o = orderRepo.findById(orderId).orElseThrow(() -> new IllegalArgumentException("Order not found"));
        o.setStatus(status);
        return orderRepo.save(o);
    }
}
