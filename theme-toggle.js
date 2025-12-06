/**
 * Theme Toggle Script
 * Handles switching between dark and light modes
 */

(function () {
  // Get saved theme or default to dark
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  // Create theme toggle button
  function createThemeToggle() {
    const button = document.createElement("button");
    button.className = "theme-toggle";
    button.setAttribute("aria-label", "Toggle theme");
    button.innerHTML = savedTheme === "dark" ? "" : "";

    button.addEventListener("click", toggleTheme);
    document.body.appendChild(button);

    return button;
  }

  // Toggle theme
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    // Update button icon
    const button = document.querySelector(".theme-toggle");
    if (button) {
      button.innerHTML = newTheme === "dark" ? "" : "";
    }
  }

  // Initialize on DOM load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createThemeToggle);
  } else {
    createThemeToggle();
  }
})();
