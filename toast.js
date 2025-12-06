/**
 * Toast Notification System
 * Replaces native alerts with beautiful, non-blocking notifications.
 */

const Toast = {
  container: null,

  init() {
    if (this.container) return;

    this.container = document.createElement("div");
    this.container.id = "toast-container";
    document.body.appendChild(this.container);
  },

  /**
   * Show a toast notification
   * @param {string} message - The message to display
   * @param {string} type - 'success', 'error', 'warning', 'info' (default: 'info')
   * @param {number} duration - Duration in ms (default: 3000)
   */
  show(message, type = "info", duration = 3000) {
    this.init();

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    // Icon based on type
    let icon = "";
    switch (type) {
      case "success":
        icon = '<i class="fas fa-check-circle"></i>';
        break;
      case "error":
        icon = '<i class="fas fa-exclamation-circle"></i>';
        break;
      case "warning":
        icon = '<i class="fas fa-exclamation-triangle"></i>';
        break;
      default:
        icon = '<i class="fas fa-info-circle"></i>';
    }

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-message">${message}</div>
      <button class="toast-close">&times;</button>
    `;

    // Close button
    toast.querySelector(".toast-close").addEventListener("click", () => {
      this.dismiss(toast);
    });

    // Auto dismiss
    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(toast);
      }, duration);
    }

    this.container.appendChild(toast);

    // Animation entry
    requestAnimationFrame(() => {
      toast.classList.add("show");
    });
  },

  dismiss(toast) {
    toast.classList.remove("show");
    toast.addEventListener("transitionend", () => {
      if (toast.parentElement) {
        toast.remove();
      }
    });
  },

  // Convenience methods
  success(msg, duration) {
    this.show(msg, "success", duration);
  },
  error(msg, duration) {
    this.show(msg, "error", duration);
  },
  warning(msg, duration) {
    this.show(msg, "warning", duration);
  },
  info(msg, duration) {
    this.show(msg, "info", duration);
  },
};

// Expose globally
window.Toast = Toast;
