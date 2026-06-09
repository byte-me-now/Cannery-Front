package com.portalcode.cannery.service.impl;

import com.portalcode.cannery.persistence.model.JobApplication;
import com.portalcode.cannery.persistence.model.Vacancy;
import com.portalcode.cannery.persistence.repository.JobApplicationRepository;
import com.portalcode.cannery.persistence.repository.VacancyRepository;
import com.portalcode.cannery.service.VacancyService;
import com.portalcode.cannery.web.mapper.VacancyMapper;
import com.portalcode.cannery.web.response.VacancyResponse;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@Service
public class VacancyServiceImpl implements VacancyService {

    private final VacancyRepository vacancyRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final VacancyMapper vacancyMapper;

    public VacancyServiceImpl(VacancyRepository vacancyRepository,
                              JobApplicationRepository jobApplicationRepository,
                              VacancyMapper vacancyMapper) {
        this.vacancyRepository = vacancyRepository;
        this.jobApplicationRepository = jobApplicationRepository;
        this.vacancyMapper = vacancyMapper;
    }

    @Override
    @Cacheable(value = "vacancies", key = "#acceptLanguage ?: 'uk'")
    @Transactional(readOnly = true)
    public List<VacancyResponse> getAll(String acceptLanguage) {
        String locale = resolveLocale(acceptLanguage);
        return vacancyRepository.findAllByOrderByPostedAtDesc().stream()
                                .map(vacancy -> vacancyMapper.toShortResponse(vacancy, locale))
                                .toList();
    }

    @Override
    @Cacheable(value = "vacancy", key = "#id + '_' + (#acceptLanguage ?: 'uk')")
    @Transactional(readOnly = true)
    public Optional<VacancyResponse> getById(Long id, String acceptLanguage) {
        String locale = resolveLocale(acceptLanguage);
        return vacancyRepository.findById(id)
                                .map(vacancy -> vacancyMapper.toResponse(vacancy, locale));
    }

    @Override
    @CacheEvict(value = {"vacancies", "vacancy"}, allEntries = true)
    @Transactional
    public void apply(Long vacancyId, String name, String email, String phone, MultipartFile resume, String coverMessage) {
        Vacancy vacancy = vacancyRepository.findById(vacancyId)
                .orElseThrow(() -> new IllegalArgumentException("Vacancy not found with id: " + vacancyId));

        JobApplication application = new JobApplication();
        application.setVacancy(vacancy);
        application.setName(name);
        application.setEmail(email);
        application.setPhone(phone);

        if (resume != null && !resume.isEmpty()) {
            try {
                application.setResumeData(resume.getBytes());
            } catch (Exception e) {
                throw new RuntimeException("Failed to read resume file", e);
            }
        }

        application.setCoverMessage(coverMessage);

        jobApplicationRepository.save(application);
    }

    private String resolveLocale(String acceptLanguage) {
        if (acceptLanguage == null || acceptLanguage.isBlank()) {
            return "uk";
        }
        String lower = acceptLanguage.toLowerCase();
        if (lower.contains("ru")) {
            return "ru";
        } else if (lower.contains("en")) {
            return "en";
        }
        return "uk";
    }

}
