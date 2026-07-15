let emailInput = document.querySelector('#email');
let passwordInput = document.querySelector('#password');
let dataTitle = document.querySelector('.data-title');
let dataTitle2 = document.querySelector('.data-title2');

let form = document.querySelector('.sign-in-form');
form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    dataTitle.textContent = `Email: ${emailInput.value}`;
    dataTitle2.textContent = `Password: ${passwordInput.value}`;
    if (emailInput.value.includes("@")) {
        // Email is valid
    } else {
        alert("Please enter a valid email address.");
        return;
    }
    window.location.href = "../index.html";
    form.reset();
})








