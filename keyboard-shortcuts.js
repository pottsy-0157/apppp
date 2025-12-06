/**
 * Keyboard Shortcuts Module
 * Global keyboard shortcuts for quick navigation and actions
 */

const KeyboardShortcuts = {
  shortcuts: {
    // Navigation
    h: {
      action: () => (window.location.href = "index.html"),
      description: "Home",
    },
    w: {
      action: () => (window.location.href = "workouts.html"),
      description: "Workouts",
    },
    s: {
      action: () => (window.location.href = "stats.html"),
      description: "Stats",
    },
    r: {
      action: () => (window.location.href = "history.html"),
      description: "History (Records)",
    },
    m: {
      action: () => (window.location.href = "measurements.html"),
      description: "Measurements",
    },
    t: {
      action: () => (window.location.href = "templates.html"),
      description: "Templates",
    },
    a: {
      action: () => (window.location.href = "admin.html"),
      description: "Admin",
    },

    // Actions
    e: { action: () => DataManager?.exportData(), description: "Export data" },
    "shift+?": {
      action: () => KeyboardShortcuts.showHelp(),
      description: "Show shortcuts",
    },
    escape: {
      action: () => KeyboardShortcuts.closeModals(),
      description: "Close modals",
    },
  },

  init() {
    document.addEventListener("keydown", (e) => {
      // Don't trigger if typing in input/textarea
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      const key = e.shiftKey
        ? `shift+${e.key.toLowerCase()}`
        : e.key.toLowerCase();
      const shortcut = this.shortcuts[key];

      if (shortcut) {
        e.preventDefault();
        shortcut.action();
      }
    });

    console.log("Keyboard shortcuts enabled. Press Shift+? for help.");
  },

  showHelp() {
    const helpText = Object.entries(this.shortcuts)
      .map(([key, { description }]) => `${key.toUpperCase()}: ${description}`)
      .join("\n");

    alert(
      `Keyboard Shortcuts:\n\n${helpText}\n\nNote: Shortcuts don't work when typing in text fields.`
    );
  },

  closeModals() {
    // Close any open modals
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.style.display = "none";
    });

    // Close confirm dialog
    if (window.ConfirmDialog && ConfirmDialog.currentResolve) {
      ConfirmDialog.currentResolve(false);
    }
  },
};

// Auto-initialize
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => KeyboardShortcuts.init());
} else {
  KeyboardShortcuts.init();
}

window.KeyboardShortcuts = KeyboardShortcuts;
