package com.portalcode.cannery.persistence.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class VacancyTranslation {

    private String title;
    private String about;
    private String location;
    private List<String> responsibilities;
    private List<String> requirements;
    private List<String> offers;

}
