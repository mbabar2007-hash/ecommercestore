<?php
session_start();
header("Content-Type: application/json");

//Opens a connection to the database
$pdo = new PDO("mysql:host=localhost;dbname=ecommerce_store;charset=utf8mb4", "root", "");
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

//Asking if something doesn't exist if not create empt cart
if (!isset($_SESSION["cart"])) $_SESSION["cart"] = array();
//Gives the actual instructions to the browser
$action = isset($_REQUEST["action"]) ? $_REQUEST["action"] : "";
$res = array("ok" => true);


if ($action == "init") {
    //init is what loadData in js sends
    $products = $pdo->query("SELECT * FROM products")->fetchAll(PDO::FETCH_ASSOC);
    $user = isset($_SESSION["user"]) ? $_SESSION["user"] : null;
    $role = isset($_SESSION["role"]) ? $_SESSION["role"] : null;
    $res = array("products" => $products, "user" => $user, "role" => $role, "cart" => $_SESSION["cart"]);
}
else if ($action == "login") {
    $u = $_POST["username"];
    $p = $_POST["password"];
    $row = $pdo->query("SELECT * FROM users WHERE username = '$u' AND password = '$p'")->fetch(PDO::FETCH_ASSOC);
    if ($row) {
        $_SESSION["user"] = $row["username"];
        $_SESSION["role"] = $row["role"];
    } else {
        $res = array("ok" => false, "msg" => "Invalid login");
    }
}
else if ($action == "logout") {
    session_destroy();
}
else if ($action == "add_cart") {
    $id = $_POST["id"];
    $_SESSION["cart"][$id] = isset($_SESSION["cart"][$id]) ? $_SESSION["cart"][$id] + 1 : 1;
}
else if ($action == "remove_cart") {
    //unset subtracts the count of one
    unset($_SESSION["cart"][$_POST["id"]]);
}
else if ($action == "checkout") {
    $_SESSION["cart"] = array();
}
else if (isset($_SESSION["role"]) && $_SESSION["role"] == "admin") {
    if ($action == "create") $pdo->exec("INSERT INTO products (name, description, price, image) VALUES ('$_POST[name]', '$_POST[desc]', '$_POST[price]', '$_Post[image]')");
 if ($action == "update") $pdo->exec("UPDATE products SET name = '$_POST[name]', price = '$_POST[price]', image = '$_POST[image]' WHERE id = $_POST[id]");
    if ($action == "delete") $pdo->exec("DELETE FROM products WHERE id = $_POST[id]");
}

echo json_encode($res);
$pdo = null;
?>