const menuDrawer = document.getElementById("menu");
const navLinks = document.querySelectorAll("#menu .nav-link");

const closeDrawer = () => {
    if (menuDrawer && menuDrawer.open) {
        menuDrawer.close();
    }
};

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
        closeDrawer();
    });
});
