--liquibase formatted sql

--changeset s0m31:alter-vacancies-table_1
alter table vacancies rename column description to about;
alter table vacancies drop column salary;
alter table vacancies drop column requirements;

alter table vacancies add column department varchar(100);
alter table vacancies add column location varchar(255);
alter table vacancies add column employment_type varchar(100);
alter table vacancies add column responsibilities jsonb;
alter table vacancies add column requirements jsonb;
alter table vacancies add column offers jsonb;
alter table vacancies add column posted_at timestamp default current_timestamp;

