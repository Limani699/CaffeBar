const menuToggle = document.querySelector(".menu-toggle");
const headerLinks = document.querySelector(".header-links");

menuToggle.addEventListener("click",function() {
    headerLinks.classList.toggle("active");
    const isOpen = headerLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "✕" : "☰";
})