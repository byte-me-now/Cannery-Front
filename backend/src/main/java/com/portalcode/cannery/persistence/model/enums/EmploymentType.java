package com.portalcode.cannery.persistence.model.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Getter
public enum EmploymentType {

    FULL_TIME("Full time", "Полная занятость", "Повна зайнятість"),
    PART_TIME("Part time", "Частичная занятость", "Неповна зайнятість"),
    CONTRACT("Contract", "Контракт", "Контракт"),
    SEASONAL("Seasonal", "Сезонная работа", "Сезонна робота");

    private final String descriptionEn;
    private final String descriptionRu;
    private final String descriptionUk;

}
