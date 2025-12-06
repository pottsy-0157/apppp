/**
 * Data Export/Import Module
 * Handles backup and restore of all app data
 */

const DataManager = {
  // Export all data to JSON
  exportData() {
    const data = {
      version: "1.0",
      exportDate: new Date().toISOString(),
      workouts: JSON.parse(localStorage.getItem("workouts") || "[]"),
      workoutHistory: JSON.parse(
        localStorage.getItem("workoutHistory") || "[]"
      ),
      bodyMeasurements: JSON.parse(
        localStorage.getItem("bodyMeasurements") || "[]"
      ),
      personalRecords: JSON.parse(
        localStorage.getItem("personalRecords") || "{}"
      ),
      theme: localStorage.getItem("theme") || "dark",
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progress-tracker-backup-${
      new Date().toISOString().split("T")[0]
    }.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (window.Toast) {
      Toast.success("Data exported successfully!");
    }
  },

  // Import data from JSON file
  importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);

          // Validate data structure
          if (!data.version) {
            throw new Error("Invalid backup file format");
          }

          // Restore data
          if (data.workouts)
            localStorage.setItem("workouts", JSON.stringify(data.workouts));
          if (data.workoutHistory)
            localStorage.setItem(
              "workoutHistory",
              JSON.stringify(data.workoutHistory)
            );
          if (data.bodyMeasurements)
            localStorage.setItem(
              "bodyMeasurements",
              JSON.stringify(data.bodyMeasurements)
            );
          if (data.personalRecords)
            localStorage.setItem(
              "personalRecords",
              JSON.stringify(data.personalRecords)
            );
          if (data.theme) localStorage.setItem("theme", data.theme);

          if (window.Toast) {
            Toast.success("Data imported successfully!");
          }

          resolve(data);
        } catch (error) {
          if (window.Toast) {
            Toast.error("Failed to import data: " + error.message);
          }
          reject(error);
        }
      };

      reader.onerror = () => {
        const error = new Error("Failed to read file");
        if (window.Toast) {
          Toast.error(error.message);
        }
        reject(error);
      };

      reader.readAsText(file);
    });
  },

  // Clear all data
  async clearAllData() {
    if (window.ConfirmDialog) {
      const confirmed = await ConfirmDialog.show(
        "This will delete ALL your data including workouts, history, and measurements. This cannot be undone!",
        "Clear All Data",
        "Delete Everything"
      );

      if (!confirmed) return false;
    }

    localStorage.clear();

    if (window.Toast) {
      Toast.success("All data cleared");
    }

    return true;
  },
};

window.DataManager = DataManager;
