const ul = document.querySelector('.cards ul');
const input = document.querySelector('.search-input'); 
const body = document.querySelector('body');

const shopWinBtn = document.querySelector('.shopWin');
const shopWindow = document.querySelector('.shopWindow');
const closeCartBtn = document.querySelector('.close-cart');
const overlay = document.querySelector('.overlay');

const cartContent = document.querySelector('.cart-content');
const totalPriceEl = document.querySelector('.total-price');
const cartCountEl = document.querySelector('.cart-count');
let products = [];
let cart = [];

async function getProducts() {
    try {
        ul.innerHTML = '<div class="loading-text">Yuklanmoqda...</div>';
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        products = data.products;
        renderProducts(products);
    } catch (error) {
        ul.innerHTML = '<div class="loading-text" style="color: red;">Xatolik yuz berdi!</div>';
        console.error(error);
    }
}

function renderProducts(productsList) {
    ul.innerHTML = '';
    if (productsList.length === 0) {
        ul.innerHTML = '<div class="loading-text">Mahsulot topilmadi.</div>';
        return;
    }
    productsList.forEach(product => {
        ul.innerHTML += `
            <li class="card">
                <img class="product-img" src="${product.thumbnail}" alt="${product.title}">
                <h3 class="product-title">${product.title}</h3>
                <p class="price">$${product.price}</p>
                <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
            </li>
        `;
    });
}

input.addEventListener('input', () => {
    const searchTerm = input.value.toLowerCase();
    const filtered = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
});

document.querySelector('.dark').addEventListener('click', () => {
    body.classList.add('dark-mode');
    body.style.backgroundColor = '#171717';
    body.style.color = '#3cff2a';
    input.style.backgroundColor = '#171717';
    input.style.color = '#fff';
    input.style.borderBottom = '1px solid #3cff2a';
});

document.querySelector('.light').addEventListener('click', () => {
    body.classList.remove('dark-mode');
    body.style.backgroundColor = '#fff';
    body.style.color = '#171717';
    input.style.backgroundColor = '#fff';
    input.style.color = '#000';
    input.style.borderBottom = '1px solid #ccc';
});

document.querySelector('.sign-up').addEventListener('click', () => {
    window.location.href = 'sign/sign-up.html';
});

document.querySelector('.sign-in').addEventListener('click', () => {
    window.location.href = 'sign/sign-in.html';
});

shopWinBtn.addEventListener('click', () => {
    shopWindow.classList.add('shopWindow-active');
    overlay.classList.add('overlay-active');
});

closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

function closeCart() {
    shopWindow.classList.remove('shopWindow-active');
    overlay.classList.remove('overlay-active');
}

ul.addEventListener('click', (event) => {
    if (event.target.classList.contains('add-to-cart')) {
        const productId = event.target.getAttribute('data-product-id');
        const selectedProduct = products.find(product => product.id == productId);
        
        
        shopWinBtn.classList.add('shopWin-animate');
        setTimeout(() => {
            shopWinBtn.classList.remove('shopWin-animate');
        }, 500); 

        if (!selectedProduct) return;

        const existingItem = cart.find(item => item.id == productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...selectedProduct, quantity: 1 });
        }
        renderCart();
    }
});

function renderCart() {
    cartContent.innerHTML = '';

    cart.forEach(item => { 
        const cartBox = document.createElement('div');
        cartBox.classList.add('cart-box');
        cartBox.dataset.id = item.id;
        cartBox.innerHTML = `
            <div class="box-shop">
                <div class="detail-box">
                    <img src="${item.thumbnail}" alt="${item.title}" class="cart-img" />
                    <div class="m-title">
                        <div class="cart-product-title">${item.title}</div>
                        <div class="cart-price">$${item.price}</div>
                    </div>
                    <input type="number" min="1" value="${item.quantity}" class="cart-quantity">
                    <i class="fa-solid fa-trash-alt cart-remove" id="trash-bin"></i>
                </div>
            </div>
        `;
        cartContent.appendChild(cartBox);

        cartBox.querySelector('.cart-remove').addEventListener('click', () => {
            cart = cart.filter(c => c.id != item.id);
            renderCart();
        });

        cartBox.querySelector('.cart-quantity').addEventListener('change', (e) => {
            let value = parseInt(e.target.value);
            if (!value || value < 1) value = 1;
            e.target.value = value;
            item.quantity = value;
            updateTotal();
            updateCartCount();
        });
    });

    updateTotal();
    updateCartCount();
}

function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = count;
}

document.querySelector('.BuyNow').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Savatingiz bo\'sh!');
        return;
    }
    alert('Buyurtmangiz yo\'lda!');
    cart = [];
    renderCart();
    closeCart();
});

getProducts();