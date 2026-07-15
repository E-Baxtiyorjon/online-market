let box = document.querySelector('.box');


async function getProducts() {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    products = data.products; 
    data.products.forEach(product => {
        box.innerHTML += `
            <li class="card">
                <img src="${product.thumbnail}" alt="${product.title}">
                <h3>${product.title}</h3>
                <h1>1</h1>
                <div class="btn">
                <button class="btn-plus">+</button>
                <button>-</button>
                </div>
            </li>
        `;
    });
}



let btnPlus = document.querySelectorAll('.btn-plus');
btnPlus.forEach(button => {
    button.addEventListener('click', () => {



    });
});





