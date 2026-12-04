
const products = [
    {
        id: 1,
        name: "Classic Americano",
        price: 18000,
        image: "https://images.pexels.com/photos/3846220/pexels-photo-3846220.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 2,
        name: "Cafe Latte",
        price: 25000,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 3,
        name: "Cappuccino",
        price: 23000,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600"
    },
    {
        id: 4,
        name: "Caramel Macchiato",
        price: 28000,
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600"
    },
    {
        id: 5,
        name: "Iced Coffee",
        price: 20000,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600"
    },
    {
        id: 6,
        name: "Mocha Coffee",
        price: 27000,
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600"
    }
];

let cart = JSON.parse(localStorage.getItem("kopiCart")) || [];

const formatPrice = price =>
    "Rp" + price.toLocaleString("id-ID");

function renderProducts() {
    const container = document.getElementById("product-list");

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${formatPrice(product.price)}</p>
                <button class="primary-button"
                    onclick="addToCart(${product.id})">
                    + Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

function saveCart() {
    localStorage.setItem("kopiCart", JSON.stringify(cart));
    renderCart();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    saveCart();
    alert(product.name + " berhasil ditambahkan!");
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    container.innerHTML = cart.length
        ? cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${formatPrice(item.price)}</p>
                    <small>Qty: ${item.quantity}</small>
                </div>
                <div>
                    <button onclick="changeQty(${item.id}, -1)">−</button>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("")
        : "<p>Keranjang masih kosong.</p>";

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-total").textContent =
        formatPrice(total);
}

function changeQty(id, amount) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
    document.getElementById("cart-overlay").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const confirmOrder = confirm(
        "Total pesanan kamu: " + formatPrice(total) +
        "\nApakah kamu ingin melanjutkan pesanan?"
    );

    if (confirmOrder) {
        alert("Pesanan berhasil dibuat! Terima kasih sudah memilih Aesth Cafe .");
        cart = [];
        saveCart();
        toggleCart();
    }
}

renderProducts();
renderCart();
