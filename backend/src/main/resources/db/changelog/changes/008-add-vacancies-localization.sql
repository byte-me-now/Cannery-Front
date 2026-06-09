--liquibase formatted sql

--changeset postalcode:add-vacancies-localization_1
alter table vacancies add column salary_min integer;
alter table vacancies add column salary_max integer;
alter table vacancies add column translations jsonb;

alter table vacancies drop column title;
alter table vacancies drop column about;
alter table vacancies drop column location;
alter table vacancies drop column responsibilities;
alter table vacancies drop column requirements;
alter table vacancies drop column offers;
