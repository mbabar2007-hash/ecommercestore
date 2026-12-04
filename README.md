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



