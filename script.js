const btn = document.querySelector(".menu-btn"),
  menu = document.getElementById("menu");
function setMenu(e) {
  (menu.classList.toggle("open", e),
    btn.setAttribute("aria-expanded", String(e)));
}
(btn.addEventListener("click", () => setMenu(!menu.classList.contains("open"))),
  menu.addEventListener("click", (e) => {
    e.target.closest("a") && setMenu(!1);
  }));
const form = document.getElementById("contact-form");
(form.addEventListener("submit", (e) => {
  (e.preventDefault(),
    (document.getElementById("status").textContent =
      "Thank you. This is a demo form, so your message was not actually sent."),
    form.reset());
}),
  (document.getElementById("year").textContent = new Date().getFullYear()));
