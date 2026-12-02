# E7sebha Backend

E7sebha is a personal finance website I built for easy managment of your own personal finances. The idea is simple: one place to keep track of your money in Egyptian pounds. You can add your cash and bank accounts, record what you spend and earn, and save up for goals. You can also ask a friend to pay you back with a money request, and they can pay it bit by bit. There's also a small marketplace where people can sell their stuff, and buyers can pay monthly using payment plans that are set up by the admin.

This repo is the backend, made with Node.js, Express and MySQL. The frontend is here: https://github.com/OmarTarek444/e7sebha-frontend

## What it does

Users can add their accounts and transactions, set savings goals, send money requests to other users, and buy or sell items on a marketplace with monthly payment plans. There are three roles: user, seller and admin.

## How to run it

1. Run `npm install`
2. Run `schema.sql` in MySQL Workbench to make the database
3. Make a MySQL user for the app:
   ```sql
   create user 'cw_app'@'localhost' identified by 'your_password';
   grant select, insert, update, delete, create, references on cw_coding.* to 'cw_app'@'localhost';
   ```
4. Copy `.env.example` into a new file called `.env` and fill in the password and a JWT secret
5. Run `npm start`

The server runs on port 3000 and makes the tables by itself the first time.

To make someone an admin, run this in Workbench and then log in again:
```sql
````

update cw_coding.users set role = 'admin' where email = 'their@email.com';