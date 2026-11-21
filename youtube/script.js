const menuButton = document.querySelector(".menu-icon");
const sidebar = document.querySelector(".sidebar");
const container = document.querySelector(".container");

menuButton.addEventListener("click", function () {
    const collapsed = sidebar.classList.toggle("small-sidebar");
    container.classList.toggle("large-container", collapsed);
    menuButton.setAttribute("aria-expanded", String(!collapsed));
});
