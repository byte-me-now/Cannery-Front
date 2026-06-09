--liquibase formatted sql

--changeset s0m31:create-vacancies-table_1
create table vacancies (
    id bigserial primary key,
    title varchar(255) not null,
    description text not null,
    requirements text,
    salary varchar(100),
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);
