package com.portalcode.cannery.web.mapper;

import com.portalcode.cannery.persistence.model.Vacancy;
import com.portalcode.cannery.persistence.model.VacancyTranslation;
import com.portalcode.cannery.persistence.model.enums.Department;
import com.portalcode.cannery.persistence.model.enums.EmploymentType;
import com.portalcode.cannery.web.response.VacancyResponse;
import java.util.List;
import org.mapstruct.Context;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;
import org.mapstruct.Named;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

import java.util.Optional;

@Mapper(
        componentModel = MappingConstants.ComponentModel.SPRING,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE,
        unmappedTargetPolicy = ReportingPolicy.IGNORE
)
public interface VacancyMapper {

    @Mapping(target = "title", source = "vacancy", qualifiedByName = "mapTitle")
    @Mapping(target = "about", source = "vacancy", qualifiedByName = "mapAbout")
    @Mapping(target = "location", source = "vacancy", qualifiedByName = "mapLocation")
    @Mapping(target = "responsibilities", source = "vacancy", qualifiedByName = "mapResponsibilities")
    @Mapping(target = "requirements", source = "vacancy", qualifiedByName = "mapRequirements")
    @Mapping(target = "offers", source = "vacancy", qualifiedByName = "mapOffers")
    @Mapping(target = "department", source = "department", qualifiedByName = "mapDepartment")
    @Mapping(target = "employmentType", source = "employmentType", qualifiedByName = "mapEmploymentType")
    VacancyResponse toResponse(Vacancy vacancy, @Context String locale);

    @Mapping(target = "title", source = "vacancy", qualifiedByName = "mapTitle")
    @Mapping(target = "location", source = "vacancy", qualifiedByName = "mapLocation")
    @Mapping(target = "about", ignore = true)
    @Mapping(target = "responsibilities", ignore = true)
    @Mapping(target = "requirements", ignore = true)
    @Mapping(target = "offers", ignore = true)
    @Mapping(target = "department", source = "department", qualifiedByName = "mapDepartment")
    @Mapping(target = "employmentType", source = "employmentType", qualifiedByName = "mapEmploymentType")
    VacancyResponse toShortResponse(Vacancy vacancy, @Context String locale);

    @Named("mapTitle")
    default String mapTitle(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getTitle() : null;
    }

    @Named("mapAbout")
    default String mapAbout(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getAbout() : null;
    }

    @Named("mapLocation")
    default String mapLocation(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getLocation() : null;
    }

    @Named("mapResponsibilities")
    default List<String> mapResponsibilities(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getResponsibilities() : null;
    }

    @Named("mapRequirements")
    default List<String> mapRequirements(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getRequirements() : null;
    }

    @Named("mapOffers")
    default List<String> mapOffers(Vacancy vacancy, @Context String locale) {
        VacancyTranslation translation = getTranslation(vacancy, locale);
        return translation != null ? translation.getOffers() : null;
    }

    @Named("mapDepartment")
    default String mapDepartment(Department department, @Context String locale) {
        if (department == null) {
            return null;
        }
        return switch (Optional.ofNullable(locale).orElse("uk")) {
            case "ru" -> department.getDescriptionRu();
            case "en" -> department.getDescriptionEn();
            default -> department.getDescriptionUk();
        };
    }

    @Named("mapEmploymentType")
    default String mapEmploymentType(EmploymentType employmentType, @Context String locale) {
        if (employmentType == null) {
            return null;
        }
        return switch (Optional.ofNullable(locale).orElse("uk")) {
            case "ru" -> employmentType.getDescriptionRu();
            case "en" -> employmentType.getDescriptionEn();
            default -> employmentType.getDescriptionUk();
        };
    }

    default VacancyTranslation getTranslation(Vacancy vacancy, String locale) {
        if (vacancy.getTranslations() == null) {
            return null;
        }
        VacancyTranslation translation = vacancy.getTranslations().get(locale);
        if (translation == null) {
            translation = vacancy.getTranslations().get("uk");
        }
        return translation;
    }

}
