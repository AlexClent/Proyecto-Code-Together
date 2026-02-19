let menu = document.getElementById("menu");
let leftMenu = document.querySelector(".left-menu");
let closeMenu = document.getElementById("closeMenu");

menu.addEventListener("click", function() {    
    leftMenu.classList.add("active");
});

closeMenu.addEventListener("click", function() {
    leftMenu.classList.remove("active");
});

let cart = document.getElementById("cart");
let cartPanel = document.querySelector("main .right-menu");
let closeCart = document.getElementById("closeCart");

cart.addEventListener("click", () => {
    cartPanel.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

const buttons = document.querySelectorAll(".products button");
const cartContainer = document.querySelector(".right-menu__items");

const cartBadge = document.getElementById("cartBadge");
let cartCount = 0;

function updateCartBadge() {
    cartBadge.textContent = cartCount;
}

buttons.forEach(button => {
    button.addEventListener("click", function() {
        let product = this.parentElement;

        let name = product.querySelector("h3").textContent;
        let price = product.querySelector("p").textContent;
        let image = product.querySelector("img").src;

        let item = document.createElement("div");
        item.classList.add("cart-item");

        item.innerHTML = `
        <img src="${image}">
        <p>${name}</p>
        <p>${price}</p>
        <span class="delete"><img src="img/delete.png" alt="Trashcan"></span>
        `;

        cartContainer.appendChild(item);

        cartCount++;
        updateCartBadge();

        item.querySelector(".delete").addEventListener("click", function() {
            item.remove();
            cartCount--;
            updateCartBadge();
        });
    });
});