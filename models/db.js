const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'cw_app',
    password: process.env.DB_password,
    database: 'cw_coding',
    connectionLimit: 10
});

const createUsersTable = `create table if not exists users (
    id            int auto_increment primary key,
    name          varchar(100) not null,
    email         varchar(255) not null unique,
    password_hash varchar(255) not null,
    role          varchar(10)  not null default 'user'
)`;

const createAccountsTable = `create table if not exists accounts (
    id              int auto_increment primary key,
    user_id         int not null,
    name            varchar(100) not null,
    type            varchar(20) not null,
    opening_balance decimal(12,2) not null default 0,
    foreign key (user_id) references users(id) on delete cascade
)`;

const createCategoriesTable = `create table if not exists categories (
    id      int auto_increment primary key,
    user_id int,
    name    varchar(50) not null,
    type    varchar(10) not null,
    foreign key (user_id) references users(id) on delete cascade
)`;

const createTransactionsTable = `create table if not exists transactions (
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
)`;

const createAuthLogsTable = `create table if not exists auth_logs (
    id         int auto_increment primary key,
    user_id    int,
    email      varchar(255),
    event      varchar(20) not null,
    status     varchar(10) not null,
    ip_address varchar(45),
    created_at datetime not null default current_timestamp,
    foreign key (user_id) references users(id) on delete set null
)`;

const createMoneyRequestsTable = `create table if not exists money_requests (
    id              int auto_increment primary key,
    from_user_id    int not null,
    to_user_id      int not null,
    from_account_id int not null,
    amount          decimal(12,2) not null,
    paid            decimal(12,2) not null default 0,
    reason          varchar(255) not null,
    category_id     int,
    due_date        date,
    status          varchar(10) not null default 'pending',
    created_at      datetime not null default current_timestamp,
    foreign key (from_user_id) references users(id) on delete cascade,
    foreign key (to_user_id) references users(id) on delete cascade,
    foreign key (from_account_id) references accounts(id) on delete cascade,
    foreign key (category_id) references categories(id) on delete set null
)`;

const createRequestPaymentsTable = `create table if not exists request_payments (
    id         int auto_increment primary key,
    request_id int not null,
    account_id int not null,
    amount     decimal(12,2) not null,
    paid_at    datetime not null default current_timestamp,
    foreign key (request_id) references money_requests(id) on delete cascade,
    foreign key (account_id) references accounts(id) on delete cascade
)`;

const createBudgetsTable = `create table if not exists budgets (
    id          int auto_increment primary key,
    user_id     int not null,
    category_id int not null,
    amount      decimal(12,2) not null,
    start_date  date not null,
    end_date    date not null,
    foreign key (user_id) references users(id) on delete cascade,
    foreign key (category_id) references categories(id) on delete cascade
)`;

const createSavingsGoalsTable = `create table if not exists savings_goals (
    id            int auto_increment primary key,
    user_id       int not null,
    name          varchar(100) not null,
    target_amount decimal(12,2) not null,
    saved         decimal(12,2) not null default 0,
    foreign key (user_id) references users(id) on delete cascade
)`;

const createSellerRequestsTable = `create table if not exists seller_requests (
    id         int auto_increment primary key,
    user_id    int not null,
    status     varchar(10) not null default 'pending',
    created_at datetime not null default current_timestamp,
    foreign key (user_id) references users(id) on delete cascade
)`;

const createPaymentPlansTable = `create table if not exists payment_plans (
    id     int auto_increment primary key,
    name   varchar(50) not null,
    months int not null,
    status varchar(10) not null default 'active'
)`;

const createListingsTable = `create table if not exists listings (
    id                int auto_increment primary key,
    seller_id         int not null,
    seller_account_id int not null,
    title             varchar(100) not null,
    description       text,
    price             decimal(12,2) not null,
    status            varchar(10) not null default 'available',
    created_at        datetime not null default current_timestamp,
    foreign key (seller_id) references users(id) on delete cascade,
    foreign key (seller_account_id) references accounts(id) on delete cascade
)`;

const createListingPlansTable = `create table if not exists listing_plans (
    listing_id int not null,
    plan_id    int not null,
    primary key (listing_id, plan_id),
    foreign key (listing_id) references listings(id) on delete cascade,
    foreign key (plan_id) references payment_plans(id)
)`;

const createPurchasesTable = `create table if not exists purchases (
    id               int auto_increment primary key,
    listing_id       int not null unique,
    buyer_id         int not null,
    buyer_account_id int not null,
    plan_id          int not null,
    total            decimal(12,2) not null,
    months           int not null,
    payments_made    int not null default 0,
    status           varchar(10) not null default 'active',
    created_at       datetime not null default current_timestamp,
    foreign key (listing_id) references listings(id),
    foreign key (buyer_id) references users(id) on delete cascade,
    foreign key (buyer_account_id) references accounts(id) on delete cascade,
    foreign key (plan_id) references payment_plans(id)
)`;

const countDefaultCategories = 'select count(*) as total from categories where user_id is null';

const insertDefaultCategories = `insert into categories (user_id, name, type) values
    (null, 'Salary',   'income'),
    (null, 'Food',     'expense'),
    (null, 'Bills',    'expense'),
    (null, 'Travel',   'expense'),
    (null, 'Shopping', 'expense')`;

module.exports = {
    pool,
    createUsersTable,
    createAccountsTable,
    createCategoriesTable,
    createTransactionsTable,
    createAuthLogsTable,
    createMoneyRequestsTable,
    createRequestPaymentsTable,
    createBudgetsTable,
    createSavingsGoalsTable,
    createSellerRequestsTable,
    createPaymentPlansTable,
    createListingsTable,
    createListingPlansTable,
    createPurchasesTable,
    countDefaultCategories,
    insertDefaultCategories
};
