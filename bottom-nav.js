/**
 * Bottom Navigation Module
 * Injects and manages the bottom navigation bar for mobile devices
 */

document.addEventListener("DOMContentLoaded", () => {
  // Only initialize on small screens (can also check via CSS media queries, but JS injection is fine)
  // We'll inject it always and let CSS hide it on desktop
  injectBottomNav();
  highlightActiveLink();
});

function injectBottomNav() {
  const nav = document.createElement("nav");
  nav.className = "bottom-nav";

  const pages = [
    { name: "Home", icon: "fa-home", link: "index.html" },
    { name: "Workouts", icon: "fa-dumbbell", link: "workouts.html" },
    { name: "Goals", icon: "fa-bullseye", link: "goals.html" },
    { name: "Exercises", icon: "fa-list", link: "exercises.html" },
    { name: "Stats", icon: "fa-chart-line", link: "stats.html" },
  ];

  let navHTML = "";
  pages.forEach((page) => {
    navHTML += `
      <a href="${page.link}" class="nav-item">
        <i class="fas ${page.icon}"></i>
        <span>${page.name}</span>
      </a>
    `;
  });

  nav.innerHTML = navHTML;
  document.body.appendChild(nav);
}

function highlightActiveLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".bottom-nav .nav-item");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
    }
  });
}
