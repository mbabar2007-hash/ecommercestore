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

## How It Works

The site is a **single page**. `frontend.html` loads once, and `script.js` shows and hides sections (shop, cart, login, admin) and redraws them with JavaScript. All data goes through `backend.php` using `fetch`, and the server answers with JSON.

```text
Browser (script.js)  ──fetch──▶  backend.php  ──PDO──▶  MySQL
        ▲                             │
        └────────── JSON ◀────────────┘
                                      └── PHP session (login + cart)
```

### Front end (`script.js`)

- Keeps a `state` object (`products`, `user`, `role`, `cart`).
- `loadData()` asks the server for everything (`action=init`) and then `render()` rebuilds the page from `state`.
- `showView()` switches between sections by toggling the `hidden` class.
- One click listener and one submit listener on `<body>` handle every button and form (event delegation), using `data-act` and `data-id` attributes.

### Back end (`backend.php`)

The server reads an `action` value and does one thing per request:

| Action | What it does | Who can use it |
|---|---|---|
| `init` | Returns products, current user, role and cart | Everyone |
| `login` | Checks username and password, stores them in the session | Everyone |
| `logout` | Destroys the session | Everyone |
| `add_cart` | Adds 1 of a product to the cart | Everyone |
| `remove_cart` | Removes a product from the cart | Everyone |
| `checkout` | Empties the cart | Everyone |
| `create` | Inserts a new product | Admin only |
| `update` | Updates a product | Admin only |
| `delete` | Deletes a product | Admin only |

The login and the cart are stored in the PHP session (on the server), so the user cannot change them from the browser. Admin actions are protected by checking `$_SESSION["role"]` on the server, not just by hiding the Admin link.

## Conclusion 
- This project was really beneficial for us since it allowed us to gain hands-on experience building a full-stack web application from scratch. We built the store where customers are able to browse products, manage a cart and log in, and where an admin can manage the catalog. We also learned how JavaScript front end communicates with the PHP back end with fetch and JSON. PHP sessions help with keeping track of carts and login, and how to write and read the data in MySQL.  
