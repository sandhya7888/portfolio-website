// Toggle the mobile navigation and keep its accessibility state in sync.
const menuButton = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector(".navigation-links");

if (menuButton && navigationLinks) {
    function closeMenu() {
        menuButton.setAttribute("aria-expanded", "false");
        navigationLinks.classList.remove("is-open");
    }

    menuButton.addEventListener("click", function () {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isExpanded));
        navigationLinks.classList.toggle("is-open", !isExpanded);
    });

    navigationLinks.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}
