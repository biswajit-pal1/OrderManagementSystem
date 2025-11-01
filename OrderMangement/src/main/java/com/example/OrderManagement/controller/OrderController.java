package com.example.OrderManagement.controller;

import com.example.OrderManagement.dto.CreateOrderRequest;
import com.example.OrderManagement.dto.OrderResponse;
import com.example.OrderManagement.model.Order;
import com.example.OrderManagement.model.User;
import com.example.OrderManagement.service.OrderService;
import com.example.OrderManagement.service.ProductService;
import com.example.OrderManagement.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class    OrderController {
    private final OrderService orderService;
    private final UserService userService;
    private final ProductService productService;


    public OrderController(OrderService orderService, UserService userService, ProductService productService) {
        this.orderService = orderService;
        this.userService = userService;
        this.productService = productService;
    }

    @PostMapping
    public ResponseEntity<?> create(@AuthenticationPrincipal UserDetails userDetails,
                                    @Valid @RequestBody CreateOrderRequest req) {
        User buyer = userService.findByEmail(userDetails.getUsername()).orElseThrow();

        if (buyer.getRole() != User.Role.BUYER)
            return ResponseEntity.status(403).body(Map.of("error", "Only buyers can place orders"));

        for (CreateOrderRequest.Item item : req.getItems()) {
            var productOpt = productService.getById(item.getProductId());
            if (productOpt.isEmpty()) {
                return ResponseEntity.status(400).body(Map.of(
                        "error", "Product with ID " + item.getProductId() + " does not exist"
                ));
            }

            var product = productOpt.get();
            if (product.getStock() < item.getQuantity()) {
                return ResponseEntity.status(400).body(Map.of(
                        "error", "Product '" + product.getName() + "' is out of stock or insufficient quantity"
                ));
            }
        }

        Order o = orderService.createOrder(buyer.getId(), req);
        return ResponseEntity.status(201).body(convert(o));
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> get(@AuthenticationPrincipal UserDetails userDetails, @PathVariable String id) {
        return orderService.getById(id)
                .map(o -> ResponseEntity.ok(convert(o)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/buyer")
    public List<OrderResponse> myOrders(@AuthenticationPrincipal UserDetails userDetails) {
        User buyer = userService.findByEmail(userDetails.getUsername()).orElseThrow();
        return orderService.getByBuyer(buyer.getId()).stream().map(this::convert).collect(Collectors.toList());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable String id, @RequestParam Order.OrderStatus status) {
        Order updated = orderService.updateStatus(id, status);
        return ResponseEntity.ok(convert(updated));
    }

    private OrderResponse convert(Order o) {
        OrderResponse r = new OrderResponse();
        r.setId(o.getId());
        r.setBuyerId(o.getBuyerId());
        r.setItems(o.getItems());
        r.setTotalAmount(o.getTotalAmount());
        r.setStatus(o.getStatus().name());
        r.setCreatedAt(o.getCreatedAt());
        r.setAddress(o.getAddress());
        if (o.getShippedAt() != null) {
            r.setShippedAt(o.getShippedAt());
        }
        if (o.getDeliveredAt() != null) {
            r.setDeliveredAt(o.getDeliveredAt());
        }
        return r;
    }
}
