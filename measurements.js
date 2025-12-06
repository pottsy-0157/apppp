/**
 * Measurements.js - Body Measurements Tracking
 * Handles logging and displaying body measurements
 */

const STORAGE_KEY = "bodyMeasurements";

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Load measurements from localStorage
function loadMeasurements() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

// Save measurements to localStorage
function saveMeasurements(measurements) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(measurements));
}

// Render measurement history
function renderHistory() {
  const measurements = loadMeasurements();
  const container = document.getElementById("measurementHistory");

  if (measurements.length === 0) {
    container.innerHTML =
      '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No measurements logged yet. Add your first entry above!</p>';
    return;
  }

  // Sort by date (newest first)
  const sorted = measurements.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  container.innerHTML = sorted
    .map(
      (m) => `
    <div class="measurement-entry" data-id="${m.id}">
      <div class="measurement-header">
        <div>
          <strong>${new Date(m.date).toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}</strong>
        </div>
        <button class="btn-delete" onclick="deleteMeasurement('${m.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="measurement-details">
        <div class="measurement-stat">
          <span class="stat-label">Weight</span>
          <span class="stat-value">${m.weight} kg</span>
        </div>
        ${
          m.bodyFat
            ? `
          <div class="measurement-stat">
            <span class="stat-label">Body Fat</span>
            <span class="stat-value">${m.bodyFat}%</span>
          </div>
        `
            : ""
        }
      </div>
      ${m.notes ? `<div class="measurement-notes">${m.notes}</div>` : ""}
    </div>
  `
    )
    .join("");
}

// Add new measurement
function addMeasurement(data) {
  const measurements = loadMeasurements();
  measurements.push({
    id: generateId(),
    ...data,
  });
  saveMeasurements(measurements);
  renderHistory();
}

// Delete measurement
window.deleteMeasurement = async function (id) {
  const confirmed = await ConfirmDialog.show(
    "Are you sure you want to delete this measurement?",
    "Delete Measurement",
    "Delete"
  );

  if (!confirmed) return;

  let measurements = loadMeasurements();
  measurements = measurements.filter((m) => m.id !== id);
  saveMeasurements(measurements);
  renderHistory();
  Toast.success("Measurement deleted");
};

// Form submission
document.addEventListener("DOMContentLoaded", () => {
  // Set default date to today
  document.getElementById("measurementDate").valueAsDate = new Date();

  // Render initial history
  renderHistory();

  // Handle form submission
  document.getElementById("measurementForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      date: document.getElementById("measurementDate").value,
      weight: parseFloat(document.getElementById("weight").value),
      bodyFat: document.getElementById("bodyFat").value
        ? parseFloat(document.getElementById("bodyFat").value)
        : null,
      notes: document.getElementById("notes").value.trim(),
    };

    addMeasurement(data);
    Toast.success("Measurement logged!");

    // Reset form
    e.target.reset();
    document.getElementById("measurementDate").valueAsDate = new Date();
  });
});
