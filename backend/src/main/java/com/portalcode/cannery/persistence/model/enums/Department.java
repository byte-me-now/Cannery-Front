package com.portalcode.cannery.persistence.model.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Getter
public enum Department {

    PRODUCTION("Production", "Производство", "Виробництво"),
    LOGISTICS("Logistics", "Логистика", "Логістика"),
    FINANCE("Finance", "Финансы", "Фінанси"),
    QUALITY_CONTROL("Quality control", "Контроль качества", "Контроль якості"),
    ACCOUNTING("Accounting", "Бухгалтерия", "Бухгалтерія"),
    SALES("Sales", "Продажи", "Продажі"),
    HR("HR", "Кадры", "Відділ кадрів"),
    MAINTENANCE("Maintenance", "Техническое обслуживание", "Технічне обслуговування"),
    ADMINISTRATION("Administration", "Администрация", "Адміністрація");

    private final String descriptionEn;
    private final String descriptionRu;
    private final String descriptionUk;

}
