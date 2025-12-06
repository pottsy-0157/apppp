/**
 * Swipe Gestures Module
 * Handles left/right swipes for navigation
 */

document.addEventListener("DOMContentLoaded", () => {
  let touchStartX = 0;
  let touchEndX = 0;
  const minSwipeDistance = 100; // px

  // Define page order for navigation
  const pageOrder = [
    "index.html",
    "workouts.html",
    "goals.html",
    "exercises.html",
    "stats.html",
    "history.html",
    "account.html",
  ];

  document.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    },
    { passive: true }
  );

  function handleSwipe() {
    const distance = touchEndX - touchStartX;

    if (Math.abs(distance) < minSwipeDistance) return;

    const currentPath =
      window.location.pathname.split("/").pop() || "index.html";
    const currentIndex = pageOrder.indexOf(currentPath);

    if (currentIndex === -1) return; // Not a navigable page

    if (distance < 0) {
      // Swipe Left -> Next Page
      if (currentIndex < pageOrder.length - 1) {
        navigateTo(pageOrder[currentIndex + 1]);
      }
    } else {
      // Swipe Right -> Previous Page
      if (currentIndex > 0) {
        navigateTo(pageOrder[currentIndex - 1]);
      }
    }
  }

  function navigateTo(page) {
    // Add a simple slide animation class before navigating (optional, requires CSS)
    document.body.style.opacity = "0.5";
    document.body.style.transition = "opacity 0.2s";
    setTimeout(() => {
      window.location.href = page;
    }, 200);
  }
});
