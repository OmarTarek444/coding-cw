use cw_coding;

create table users (
  id            int auto_increment primary key,
  name          varchar(100) not null,
  email         varchar(255) not null unique,
  password_hash varchar(255) not null,
  role          varchar(10)  not null default 'user'
);