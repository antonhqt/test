const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector(".toast");
let itemCount = 0;
let toastTimer;

document.querySelectorAll(".add-button").forEach((button) => {
    button.addEventListener("click", () => {
        itemCount += 1;
        cartCount.textContent = itemCount;

        toast.textContent = `${button.dataset.name} added to your cart`;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    });
});

document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelector(".nav a.active")?.classList.remove("active");
        link.classList.add("active");
    });
});
