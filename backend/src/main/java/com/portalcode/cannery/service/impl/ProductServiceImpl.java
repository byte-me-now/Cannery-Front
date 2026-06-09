package com.portalcode.cannery.service.impl;

import com.portalcode.cannery.persistence.repository.ProductRepository;
import com.portalcode.cannery.service.ProductService;
import com.portalcode.cannery.web.mapper.ProductMapper;
import com.portalcode.cannery.web.response.ProductResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;
    private final ProductMapper productMapper = ProductMapper.INSTANCE;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public List<ProductResponse> getAll() {
        return productRepository.findAll().stream()
                .map(productMapper::toResponse)
                .toList();
    }
}
