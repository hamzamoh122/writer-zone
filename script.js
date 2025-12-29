const body = document.querySelector("body");
sidebar = body.querySelector("nav.sidebar");
sidebarToggle = body.querySelector("#menu-toggle");

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  if (sidebar.classList.contains("close")) {
    localStorage.setItem("status", "close");
  } else {
    localStorage.setItem("status", "open");
  }
});
