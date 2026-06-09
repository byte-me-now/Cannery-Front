--liquibase formatted sql

--changeset s0m31:create-contact-messages-table_1
create table contact_messages (
    id bigserial primary key,
    name varchar(255) not null,
    email varchar(255) not null,
    subject varchar(255),
    message text not null,
    created_at timestamp default current_timestamp
);
