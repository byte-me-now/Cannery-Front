--liquibase formatted sql

--changeset s0m31:create-job-applications-table_1
create table job_applications (
    id bigserial primary key,
    vacancy_id bigint not null references vacancies(id),
    name varchar(255) not null,
    email varchar(255) not null,
    phone varchar(50) not null,
    resume_data bytea,
    cover_message text,
    created_at timestamp default current_timestamp
);
