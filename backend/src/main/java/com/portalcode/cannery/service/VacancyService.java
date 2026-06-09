package com.portalcode.cannery.service;

import com.portalcode.cannery.web.response.VacancyResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

public interface VacancyService {

    List<VacancyResponse> getAll(String acceptLanguage);

    Optional<VacancyResponse> getById(Long id, String acceptLanguage);

    void apply(Long vacancyId, String name, String email, String phone, MultipartFile resume, String coverMessage);

}
