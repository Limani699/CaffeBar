const menuToggle = document.querySelector(".menu-toggle");
const headerLinks = document.querySelector(".header-links");

menuToggle.addEventListener("click",function() {
    headerLinks.classList.toggle("active");
    const isOpen = headerLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "✕" : "☰";
})

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");
const categoryTitles = document.querySelectorAll(".category-title");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {

        const filter = this.dataset.filter;

        products.forEach(product => {

            if (filter === "all" || product.dataset.category === filter) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

        categoryTitles.forEach(title => {

            if (filter === "all" || title.dataset.category === filter) {
                title.style.display = "block";
            } else {
                title.style.display = "none";
            }

        });

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

    });
});

let cartCount = 0;
let totalPrice = 0;

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

    button.addEventListener("click", function() {

        let price = parseFloat(this.dataset.price);

        cartCount++;
        totalPrice += price;

        document.getElementById("cart-count").textContent = cartCount;

        document.getElementById("total-price").textContent =
            totalPrice.toFixed(2) + "€";

    });

});


/* validimi i formes*/
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = contactForm.querySelector('[name="name"]').value.trim();
        const email = contactForm.querySelector('[name="email"]').value.trim();
        const message = contactForm.querySelector('[name="message"]').value.trim();

        const formMessage = document.getElementById("form-message");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please fill in all required fields!";
            formMessage.style.color = "red";

        } else {

            formMessage.textContent = "Your message has been sent successfully!";
            formMessage.style.color = "green";

            contactForm.reset();
        }

    });

}

function checkOpeningHours() {

    const now = new Date();

    const day = now.getDay();
    const hour = now.getHours();

    const openingStatus = document.getElementById("opening-status");

    if (!openingStatus) return;

    let openingTime;
    let closingTime;

    if (day >= 1 && day <= 5) {
        openingTime = 7;
        closingTime = 22;
    } else {
        openingTime = 8;
        closingTime = 23;
    }

    if (hour >= openingTime && hour < closingTime) {

        openingStatus.textContent = "● Open Now";
        openingStatus.style.color = "green";

    } else {

        openingStatus.textContent = "● Closed";
        openingStatus.style.color = "red";

    }
}

checkOpeningHours();