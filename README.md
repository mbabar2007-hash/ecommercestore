# E-Commerce Store
Web Programming Final Project Group 11

## Tire Store
This is a small e-commerce website that sells tires, this was built for our web programming final project. Customers have the ability to browse products, add them to a cart and "check out". An admin also has the ability to log in to edit, add, and delete any products. 

Team: Mayez Babar, Max Gignac, Frank Rendon Abreu, and Youssef Kassab
Course: Web Programming - 45856

TA: Cris 

## Features
### Customers
- Browse the products catalog (description, image, name, and price)
- Add and remove items from the cart
- Log in and Log out
- Checkout form (name, address, and credit card info)

### Admin (login with the admin account)
- Add new products
- Edit the products price, description, and image URL
- Delete any products (with a confirmation popup)

## Tech Stack

| Part         | Technology                                             |
|--------------|-------------------------------------------------------|
| Front end    | HTML, CSS, vanilla JavaScript (`fetch`, no frameworks) |
| Back end     | PHP (sessions + PDO)                                   |
| Database     | MySQL                                                  |
| Local server | XAMPP (Apache + MySQL)                                 |

## Project Structure

```text
ecommercestore/
├── frontend.html   # The single page: nav, shop, cart, login and admin sections
├── style.css       # All styling
├── script.js       # Front-end logic: renders the page, handles clicks and forms
└── backend.php     # API: one endpoint that does different things based on `action`
```

## How to Run It (XAMPP)
1. Start XAMPP
- Open the XAMPP Control Panel and start MySQL and Apache

2. Copy the project
- Put the ecommercestore folder inside XAMPP's htdocs folder:
- For Windows: C:\xampp\htdocs\
- Mac: /Applications/XAMPP/htdocs/
- Make sure the path ends up as htdocs/ecommercestore/frontend.html (not a folder inside a folder).

3. Create a database

Step 1: Go to `http://localhost/phpmyadmin`.

Step 2: Open the **SQL** tab.

Step 3: Paste the following SQL code and click **Go**.

```sql
CREATE DATABASE ecommerce_store;
USE ecommerce_store;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    description VARCHAR(255),
    price DECIMAL(10,2),
    image VARCHAR(500)
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    password VARCHAR(100),
    role VARCHAR(20)
);

INSERT INTO users (username, password, role) VALUES
('admin', 'admin123', 'admin'),
('user', 'user123', 'user');

INSERT INTO products (name, description, price, image) VALUES
('All-Season Tire', '205/55R16 all-season', 99.99, 'https://picsum.photos/400/500?1'),
('Winter Tire', '225/45R17 winter', 119.99, 'https://picsum.photos/400/500?2');
```

4. Open the site

Open the website through `http://localhost/...`. Opening the file directly (`file://`) or using VS Code Live Server will not work because those do not run PHP.

### Test Accounts

| Username | Password   | Role     |
|----------|------------|----------|
| `admin`  | `admin123` | admin    |
| `user`   | `user123`  | customer |

### Troubleshooting

| Problem | Fix |
|---------|-----|
| Nav shows but no products | Check `http://localhost/ecommercestore/backend.php?action=init`. It should return JSON. If it shows an error, check the database or MySQL. |
| `Unknown database` error | Run the SQL script in Step 3. |
| Page loads but JSON looks broken | Make sure `backend.php` has no text after the last PHP line (no closing `?>` followed by anything). |
| CSS changes don't show | Hard refresh with `Ctrl + F5` and check that you edited the file inside `htdocs`. |

