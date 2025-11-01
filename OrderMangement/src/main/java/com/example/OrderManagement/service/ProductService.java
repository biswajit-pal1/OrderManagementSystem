package com.example.OrderManagement.service;

import com.example.OrderManagement.dto.ProductDto;
import com.example.OrderManagement.model.Product;
import com.example.OrderManagement.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public Product createProduct(String sellerId, ProductDto dto) {
        Product p = Product.builder()
                .sellerId(sellerId)
                .name(dto.getName())
                .description(dto.getDescription())
                .price(dto.getPrice())
                .stock(dto.getStock())
                .imageUrl(dto.getImageUrl())
                .imagePublicId(dto.getImagePublicId())
                .build();
        return repo.save(p);
    }

    public List<Product> listAll() {
        return repo.findAll();
    }

    public Optional<Product> getById(String id) {
        return repo.findById(id);
    }

    public List<Product> getBySeller(String sellerId) {
        return repo.findBySellerId(sellerId);
    }

    public Product update(String id, ProductDto dto) {
        Product p = repo.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
        p.setName(dto.getName());
        p.setDescription(dto.getDescription());
        p.setPrice(dto.getPrice());
        p.setStock(dto.getStock());
        if (dto.getImageUrl() != null) p.setImageUrl(dto.getImageUrl());
        if (dto.getImagePublicId() != null) p.setImagePublicId(dto.getImagePublicId());
        return repo.save(p);
    }

    public void delete(String id) {
        repo.deleteById(id);
    }
}
