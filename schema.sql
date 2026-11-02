use cw_coding;

create table users (
  id            int auto_increment primary key,
  name          varchar(100) not null,
  email         varchar(255) not null unique,
  password_hash varchar(255) not null,
  role          varchar(10)  not null default 'user'
);



use cw_coding;

create table if not exists accounts  (
  id              int auto_increment primary key,
  user_id         int not null,
  name            varchar(100) not null,
  type            varchar(20) not null,
  opening_balance decimal(12,2) not null default 0,
  foreign key (user_id)
    references users(id)
    on delete cascade
);


use cw_coding;

create table categories (
  id      int auto_increment primary key,
  user_id int,
  name    varchar(50) not null,
  type    varchar(10) not null,
  foreign key (user_id)
    references users(id)
    on delete cascade
);


use cw_coding;

create table transactions (
  id               int auto_increment primary key,
  user_id          int not null,
  account_id       int not null,
  category_id      int,
  to_account_id    int,
  description      varchar(255) not null,
  amount           decimal(12,2) not null,
  type             varchar(10) not null,
  transaction_date date not null,
  notes            text,
  foreign key (user_id) references users(id) on delete cascade,
  foreign key (account_id) references accounts(id) on delete cascade,
  foreign key (to_account_id) references accounts(id) on delete cascade,
  foreign key (category_id) references categories(id) on delete set null
);



use cw_coding;

insert into categories (user_id, name, type) values
  (null, 'Salary',   'income'),
  (null, 'Food',     'expense'),
  (null, 'Bills',    'expense'),
  (null, 'Travel',   'expense'),
  (null, 'Shopping', 'expense');


  use cw_coding;

create table auth_logs (
  id         int auto_increment primary key,
  user_id    int,
  email      varchar(255),
  event      varchar(20) not null,
  status     varchar(10) not null,
  ip_address varchar(45),
  created_at datetime not null default current_timestamp,
  foreign key (user_id)
    references users(id)
    on delete set null
);