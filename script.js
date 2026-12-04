document.addEventListener("DOMContentLoaded", function () {
    let state = { products: [], user: null, role: null, cart: {} };
    const getEl = function (id) { return document.getElementById(id); };

    function postAPI(data, cb) {
        fetch("backend.php", { method: "POST", body: new URLSearchParams(data) })
        //Sends post request to the php with data and converts JSON reply into an object into an object
            .then(function (r) { return r.json(); }).then(function (d) { if (cb) cb(d); });
    }

    function loadData() {
        //Saces the reply into "State" then calls the render function
        fetch("backend.php?action=init").then(function (r) { return r.json(); }).then(function (d) { state = d; render(); });
    }

    function showView(view) {
        //Shows one section and hides the others. Uses classList.toggle to determine which one is shown when it is chosen.
        if (view == "admin" && state.role != "admin") return showView("login");
        let pages = { shop: "view-shop", cart: "view-cart", login: "loginForm", admin: "view-admin" };
        for (let k in pages) getEl(pages[k]).classList.toggle("hidden", k != view);
        render();
    }

    function render() {
        //heart of the file rebuilds the display from state 
        let count = 0, total = 0, shop = "", cart = "", admin = "";
        //Counts and displays the number of items
        for (let id in state.cart) count += Number(state.cart[id]);
        
        //builds nav links which appear depending on the login status
        let nav = '<a data-view="shop">Shop</a> <a data-view="cart">Cart (' + count + ')</a> ';
        if (state.user) {
            if (state.role == "admin") nav += '<a data-view="admin">Admin</a> ';
            nav += '<a data-act="logout">Logout (' + state.user + ')</a>';
        } else nav += '<a data-view="login">Login</a>';
        getEl("navLinks").innerHTML = nav;

        //Loops through products and builds HTML
        //Like their shop card admin table
        //Their info in the cart
        for (let p of state.products) {
            shop += '<div class="card"><img src="' + p.image + '"><h3>' + p.name + '</h3><p>' + p.description + '</p><b>$' + p.price + '</b><br><button data-act="add_cart" data-id="' + p.id + '">Add to Cart</button></div>';
            //Long ahh line of code for admin adding stuff image is buggy thou
            admin += '<tr><td><input id="n-' + p.id + '" value="' + p.name + '"></td><td><input id="p-' + p.id + '" type="number" step="0.01" value="' + p.price + '"></td><td><button data-act="update" data-id="' + p.id + '">Save</button><button data-act="delete" data-id="' + p.id + '">Delete</button></td><td><input id="i-'+ p.id +'" + value ="' + p.image + '"></td></tr>';
            if (state.cart[p.id]) {
                let sub = p.price * state.cart[p.id];
                total += sub;
                cart += '<tr><td>' + p.name + '</td><td>' + state.cart[p.id] + '</td><td>$' + sub.toFixed(2) + '</td><td><button data-act="remove_cart" data-id="' + p.id + '">Remove</button></td></tr>';
            }
        }
        //innerHTML pastes the finished strings into the web page
        getEl("view-shop").innerHTML = shop;
        getEl("cartBody").innerHTML = cart;
        getEl("adminBody").innerHTML = admin;
        getEl("cartTotal").textContent = "Total: $" + total.toFixed(2);
        getEl("checkoutForm").classList.toggle("hidden", total == 0);
    }

    document.body.addEventListener("click", function (e) {
        //just listens for user click inputs
        let view = e.target.dataset.view, act = e.target.dataset.act, id = e.target.dataset.id;
        if (view) showView(view);
        if (act == "logout") postAPI({ action: "logout" }, function () { loadData(); showView("shop"); });
        if (act == "add_cart" || act == "remove_cart") postAPI({ action: act, id: id }, loadData);
        if (act == "update") postAPI({ action: "update", id: id, name: getEl("n-" + id).value, price: getEl("p-" + id).value, image: getEl("i-" + id).value }, function () { alert("Saved!"); loadData(); });
        if (act == "delete" && confirm("Delete?")) postAPI({ action: "delete", id: id }, loadData);
    });

    document.body.addEventListener("submit", function (e) {
        e.preventDefault();
        //listens for any user submit inputs
        if (e.target.id == "checkoutForm") postAPI({ action: "checkout" }, function () { alert("Order confirmed!"); loadData(); });
        if (e.target.id == "loginForm") postAPI({ action: "login", username: getEl("luser").value, password: getEl("lpass").value }, function (r) { if (r.ok) { loadData(); showView("shop"); } else alert(r.msg); });
        if (e.target.id == "addForm") postAPI({ action: "create", name: getEl("aname").value, desc: getEl("adesc").value, price: getEl("aprice").value }, function () { e.target.reset(); loadData(); });
    });

    loadData();
});
