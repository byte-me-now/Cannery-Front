package com.portalcode.cannery.web.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class VacancyResponse {

    private Long id;
    private String title;
    private String department;
    private String location;
    private String employmentType;
    private String about;
    private List<String> responsibilities;
    private List<String> requirements;
    private List<String> offers;
    private LocalDateTime postedAt;
    private Integer salaryMin;
    private Integer salaryMax;

}
