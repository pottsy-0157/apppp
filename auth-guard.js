/**
 * Auth Guard Script
 * Include this in all protected pages to check authentication
 * Add this script BEFORE other page scripts
 */

(function () {
  // Check if Firebase is loaded
  if (!window.firebaseAuth) {
    console.warn("Firebase not loaded yet, waiting...");
    return;
  }

  // Check if we're on the login page
  const isLoginPage = window.location.pathname.includes("login.html");
  const isIndexPage =
    window.location.pathname.includes("index.html") ||
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/Progress/") ||
    window.location.pathname.endsWith("/Progress");

  if (isLoginPage || isIndexPage) {
    // Allow access to login and index pages without auth
    return;
  }

  // For all other pages, check auth
  firebaseAuth.onAuthStateChanged((user) => {
    if (!user) {
      // Not logged in - redirect to login
      console.log("No user authenticated, redirecting to login");
      window.location.href = "login.html";
    } else {
      console.log("User authenticated:", user.email);
    }
  });
})();
