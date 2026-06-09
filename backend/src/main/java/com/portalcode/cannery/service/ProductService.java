package com.portalcode.cannery.service;

import com.portalcode.cannery.web.response.ProductResponse;

import java.util.List;

public interface ProductService {
    List<ProductResponse> getAll();
}
