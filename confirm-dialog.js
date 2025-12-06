/**
 * Confirmation Dialog System
 * Replaces native confirm() with a beautiful modal dialog.
 */

const ConfirmDialog = {
  overlay: null,
  resolve: null,
  reject: null,

  init() {
    if (this.overlay) return;

    this.overlay = document.createElement("div");
    this.overlay.id = "confirm-dialog-overlay";
    this.overlay.innerHTML = `
      <div class="confirm-dialog-content">
        <h3 id="confirm-title">Confirm Action</h3>
        <p id="confirm-message">Are you sure?</p>
        <div class="confirm-actions">
          <button class="btn btn-secondary" id="confirm-cancel">Cancel</button>
          <button class="btn btn-danger" id="confirm-ok">Confirm</button>
        </div>
      </div>
    `;

    document.body.appendChild(this.overlay);

    // Event listeners
    this.overlay
      .querySelector("#confirm-cancel")
      .addEventListener("click", () => this.close(false));
    this.overlay
      .querySelector("#confirm-ok")
      .addEventListener("click", () => this.close(true));

    // Close on background click
    this.overlay.addEventListener("click", (e) => {
      if (e.target === this.overlay) this.close(false);
    });

    // Keyboard support
    document.addEventListener("keydown", (e) => {
      if (!this.overlay.classList.contains("active")) return;
      if (e.key === "Escape") this.close(false);
      if (e.key === "Enter") this.close(true);
    });
  },

  /**
   * Show confirmation dialog
   * @param {string} message - The message to display
   * @param {string} title - The title of the dialog (optional)
   * @param {string} confirmText - Text for confirm button (default: "Confirm")
   * @returns {Promise<boolean>} - Resolves to true if confirmed, false otherwise
   */
  show(message, title = "Confirm Action", confirmText = "Confirm") {
    this.init();

    return new Promise((resolve) => {
      this.resolve = resolve;

      document.getElementById("confirm-title").textContent = title;
      document.getElementById("confirm-message").textContent = message;

      const okBtn = document.getElementById("confirm-ok");
      okBtn.textContent = confirmText;

      this.overlay.classList.add("active");
      okBtn.focus();
    });
  },

  close(result) {
    this.overlay.classList.remove("active");
    if (this.resolve) {
      this.resolve(result);
      this.resolve = null;
    }
  },
};

window.ConfirmDialog = ConfirmDialog;
