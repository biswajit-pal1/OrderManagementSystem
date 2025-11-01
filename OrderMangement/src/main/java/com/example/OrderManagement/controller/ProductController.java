package com.example.OrderManagement.controller;

import com.example.OrderManagement.dto.ProductDto;
import com.example.OrderManagement.model.Product;
import com.example.OrderManagement.model.User;
import com.example.OrderManagement.service.ImageUploadService;
import com.example.OrderManagement.service.ProductService;
import com.example.OrderManagement.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final UserService userService;
    private final ImageUploadService imageUploadService;
    private final ObjectMapper objectMapper;

    public ProductController(ProductService productService, UserService userService, ImageUploadService imageUploadService, ObjectMapper objectMapper) {
        this.productService = productService;
        this.userService = userService;
        this.imageUploadService = imageUploadService;
        this.objectMapper = objectMapper;
    }

    @GetMapping
    public List<Product> listAll() {
        return productService.listAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable String id) {
        return productService.getById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(404).body(Map.of("message", "Product not found")));
    }

    @PostMapping(value = "/seller", consumes = {"multipart/form-data"})
    public ResponseEntity<?> createProduct(@AuthenticationPrincipal UserDetails userDetails,
                                           @RequestPart("data") String data,
                                           @RequestPart(value = "image", required = false) MultipartFile image) {
        try {
            ProductDto dto = objectMapper.readValue(data, ProductDto.class);
            User seller = userService.findByEmail(userDetails.getUsername()).orElseThrow();
            if (seller.getRole() != User.Role.SELLER)
                return ResponseEntity.status(403).body(Map.of("message", "Only seller can create products"));

            if (image != null && !image.isEmpty()) {
                Map uploadResult = imageUploadService.uploadImage(image);
                dto.setImageUrl((String) uploadResult.get("secure_url"));
                dto.setImagePublicId((String) uploadResult.get("public_id"));
            }

            Product created = productService.createProduct(seller.getId(), dto);
            return ResponseEntity.status(201).body(created);

        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Image upload failed", "error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("message", "Failed to create product", "error", e.getMessage()));
        }
    }

    @PutMapping(value = "/seller/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> update(@AuthenticationPrincipal UserDetails userDetails,
                                    @PathVariable String id,
                                    @RequestPart("data") String data,
                                    @RequestPart(value = "image", required = false) MultipartFile image) {
        try {
            ProductDto dto = objectMapper.readValue(data, ProductDto.class);
            User seller = userService.findByEmail(userDetails.getUsername()).orElseThrow();
            Product existingProduct = productService.getById(id).orElseThrow();
            if (!existingProduct.getSellerId().equals(seller.getId()))
                return ResponseEntity.status(403).body(Map.of("message", "Not your product"));

            if (image != null && !image.isEmpty()) {
                if (existingProduct.getImagePublicId() != null)
                    imageUploadService.deleteImage(existingProduct.getImagePublicId());

                Map uploadResult = imageUploadService.uploadImage(image);
                dto.setImageUrl((String) uploadResult.get("secure_url"));
                dto.setImagePublicId((String) uploadResult.get("public_id"));
            }

            Product updated = productService.update(id, dto);
            return ResponseEntity.ok(updated);

        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Image upload failed", "error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("message", "Failed to update product", "error", e.getMessage()));
        }
    }

    @DeleteMapping("/seller/{id}")
    public ResponseEntity<?> delete(@AuthenticationPrincipal UserDetails userDetails, @PathVariable String id) {
        try {
            User seller = userService.findByEmail(userDetails.getUsername()).orElseThrow();
            Product existingProduct = productService.getById(id).orElseThrow();
            if (!existingProduct.getSellerId().equals(seller.getId()))
                return ResponseEntity.status(403).body(Map.of("message", "Not your product"));

            if (existingProduct.getImagePublicId() != null) {
                imageUploadService.deleteImage(existingProduct.getImagePublicId());
            }

            productService.delete(id);
            return ResponseEntity.noContent().build();

        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Failed to delete product image", "error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("message", "Failed to delete product", "error", e.getMessage()));
        }
    }
}

