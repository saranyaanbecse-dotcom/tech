// highlight active menu
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(remove => remove.classList.remove("active"));
        link.classList.add("active");
    });
});
