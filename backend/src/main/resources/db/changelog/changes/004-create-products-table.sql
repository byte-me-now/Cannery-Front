--liquibase formatted sql

--changeset s0m31:create-products-table_1
create table products (
    id bigserial primary key,
    name varchar(255) not null,
    description text,
    weight varchar(50),
    composition text,
    price decimal(10, 2),
    image_url varchar(500),
    category varchar(100),
    created_at timestamp default current_timestamp
);
