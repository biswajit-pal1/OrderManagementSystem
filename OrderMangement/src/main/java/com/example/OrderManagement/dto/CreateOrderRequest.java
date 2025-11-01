package com.example.OrderManagement.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class CreateOrderRequest {
    @NotEmpty
    private List<Item> items;

    @Data
    public static class Item {
        @NotNull
        private String productId;
        @Min(1)
        private int quantity;
    }
}
