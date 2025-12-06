/**
 * Cloud Sync Module
 * Handles real-time synchronization between localStorage and Firestore
 */

const CloudSync = {
  userId: null,
  syncEnabled: false,
  listeners: [],
  syncStatus: "idle", // idle, syncing, synced, error

  // Initialize cloud sync for a user
  init(userId) {
    if (!userId) {
      console.error("Cannot initialize sync without user ID");
      return;
    }

    this.userId = userId;
    this.syncEnabled = true;
    this.syncStatus = "syncing";

    console.log("Initializing cloud sync for user:", userId);

    // Start syncing all data types
    this.syncWorkouts();
    this.syncWorkoutHistory();
    this.syncBodyMeasurements();
    this.syncPersonalRecords();
    this.syncSettings();

    this.syncStatus = "synced";
  },

  // Stop all sync listeners
  stop() {
    console.log("Stopping cloud sync");
    this.syncEnabled = false;
    this.listeners.forEach((unsubscribe) => unsubscribe());
    this.listeners = [];
    this.userId = null;
    this.syncStatus = "idle";
  },

  // Sync workouts
  syncWorkouts() {
    if (!this.syncEnabled || !window.FirebaseDB) return;

    // Listen for cloud changes
    const unsubscribe = FirebaseDB.listenToCollection(
      this.userId,
      "workouts",
      (cloudData) => {
        // Convert cloud object to array
        const workouts = Object.values(cloudData);

        // Update localStorage
        localStorage.setItem("workouts", JSON.stringify(workouts));

        // Dispatch event for UI updates
        window.dispatchEvent(
          new CustomEvent("workoutsUpdated", { detail: workouts })
        );

        console.log("Workouts synced from cloud:", workouts.length);
      }
    );

    this.listeners.push(unsubscribe);

    // Sync local changes to cloud
    this.watchLocalStorage("workouts", async (workouts) => {
      if (!this.syncEnabled) return;

      for (const workout of workouts) {
        const id =
          workout.id ||
          Date.now().toString() + Math.random().toString(36).substr(2, 9);
        await FirebaseDB.saveToCollection(this.userId, "workouts", id, {
          ...workout,
          id,
        });
      }
    });
  },

  // Sync workout history
  syncWorkoutHistory() {
    if (!this.syncEnabled || !window.FirebaseDB) return;

    const unsubscribe = FirebaseDB.listenToCollection(
      this.userId,
      "workoutHistory",
      (cloudData) => {
        const history = Object.values(cloudData);
        localStorage.setItem("workoutHistory", JSON.stringify(history));
        window.dispatchEvent(
          new CustomEvent("workoutHistoryUpdated", { detail: history })
        );
        console.log("Workout history synced from cloud:", history.length);
      }
    );

    this.listeners.push(unsubscribe);

    this.watchLocalStorage("workoutHistory", async (history) => {
      if (!this.syncEnabled) return;

      for (const item of history) {
        const id =
          item.id ||
          Date.now().toString() + Math.random().toString(36).substr(2, 9);
        await FirebaseDB.saveToCollection(this.userId, "workoutHistory", id, {
          ...item,
          id,
        });
      }
    });
  },

  // Sync body measurements
  syncBodyMeasurements() {
    if (!this.syncEnabled || !window.FirebaseDB) return;

    const unsubscribe = FirebaseDB.listenToCollection(
      this.userId,
      "bodyMeasurements",
      (cloudData) => {
        const measurements = Object.values(cloudData);
        localStorage.setItem("bodyMeasurements", JSON.stringify(measurements));
        window.dispatchEvent(
          new CustomEvent("measurementsUpdated", { detail: measurements })
        );
        console.log("Measurements synced from cloud:", measurements.length);
      }
    );

    this.listeners.push(unsubscribe);

    this.watchLocalStorage("bodyMeasurements", async (measurements) => {
      if (!this.syncEnabled) return;

      for (const measurement of measurements) {
        const id = measurement.id || measurement.date || Date.now().toString();
        await FirebaseDB.saveToCollection(this.userId, "bodyMeasurements", id, {
          ...measurement,
          id,
        });
      }
    });
  },

  // Sync personal records
  syncPersonalRecords() {
    if (!this.syncEnabled || !window.FirebaseDB) return;

    const unsubscribe = FirebaseDB.listenToCollection(
      this.userId,
      "personalRecords",
      (cloudData) => {
        localStorage.setItem("personalRecords", JSON.stringify(cloudData));
        window.dispatchEvent(
          new CustomEvent("personalRecordsUpdated", { detail: cloudData })
        );
        console.log("Personal records synced from cloud");
      }
    );

    this.listeners.push(unsubscribe);

    this.watchLocalStorage("personalRecords", async (records) => {
      if (!this.syncEnabled) return;

      for (const [exercise, record] of Object.entries(records)) {
        await FirebaseDB.saveToCollection(
          this.userId,
          "personalRecords",
          exercise,
          record
        );
      }
    });
  },

  // Sync settings (theme, etc.)
  syncSettings() {
    if (!this.syncEnabled || !window.FirebaseDB) return;

    const unsubscribe = FirebaseDB.listenToCollection(
      this.userId,
      "settings",
      (cloudData) => {
        if (cloudData.theme) {
          localStorage.setItem("theme", cloudData.theme.value);
          window.dispatchEvent(
            new CustomEvent("themeUpdated", { detail: cloudData.theme.value })
          );
        }
        console.log("Settings synced from cloud");
      }
    );

    this.listeners.push(unsubscribe);

    // Watch for theme changes
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme) {
      FirebaseDB.saveToCollection(this.userId, "settings", "theme", {
        value: currentTheme,
      });
    }
  },

  // Watch localStorage for changes and sync to cloud
  watchLocalStorage(key, syncCallback) {
    // Override localStorage setItem to detect changes
    const originalSetItem = localStorage.setItem;

    localStorage.setItem = function (storageKey, value) {
      originalSetItem.apply(this, arguments);

      if (storageKey === key) {
        try {
          const data = JSON.parse(value);
          syncCallback(data);
        } catch (e) {
          // Not JSON or sync error
          console.error("Sync error:", e);
        }
      }
    };
  },

  // Manual sync trigger
  async manualSync() {
    if (!this.userId || !this.syncEnabled) {
      console.error("Sync not enabled");
      return false;
    }

    this.syncStatus = "syncing";

    try {
      // Push all local data to cloud
      const workouts = JSON.parse(localStorage.getItem("workouts") || "[]");
      const workoutHistory = JSON.parse(
        localStorage.getItem("workoutHistory") || "[]"
      );
      const bodyMeasurements = JSON.parse(
        localStorage.getItem("bodyMeasurements") || "[]"
      );
      const personalRecords = JSON.parse(
        localStorage.getItem("personalRecords") || "{}"
      );
      const theme = localStorage.getItem("theme") || "dark";

      // Save workouts
      for (const workout of workouts) {
        const id =
          workout.id ||
          Date.now().toString() + Math.random().toString(36).substr(2, 9);
        await FirebaseDB.saveToCollection(this.userId, "workouts", id, {
          ...workout,
          id,
        });
      }

      // Save workout history
      for (const history of workoutHistory) {
        const id =
          history.id ||
          Date.now().toString() + Math.random().toString(36).substr(2, 9);
        await FirebaseDB.saveToCollection(this.userId, "workoutHistory", id, {
          ...history,
          id,
        });
      }

      // Save measurements
      for (const measurement of bodyMeasurements) {
        const id = measurement.id || measurement.date || Date.now().toString();
        await FirebaseDB.saveToCollection(this.userId, "bodyMeasurements", id, {
          ...measurement,
          id,
        });
      }

      // Save personal records
      for (const [exercise, record] of Object.entries(personalRecords)) {
        await FirebaseDB.saveToCollection(
          this.userId,
          "personalRecords",
          exercise,
          record
        );
      }

      // Save theme
      await FirebaseDB.saveToCollection(this.userId, "settings", "theme", {
        value: theme,
      });

      this.syncStatus = "synced";
      console.log("Manual sync complete");

      if (window.Toast) {
        Toast.success("Data synced to cloud");
      }

      return true;
    } catch (error) {
      this.syncStatus = "error";
      console.error("Manual sync error:", error);

      if (window.Toast) {
        Toast.error("Sync failed: " + error.message);
      }

      return false;
    }
  },

  // Get sync status
  getStatus() {
    return this.syncStatus;
  },

  // Delete a workout (sync to cloud)
  async deleteWorkout(workoutId) {
    if (!this.userId || !this.syncEnabled) return false;

    try {
      await FirebaseDB.deleteFromCollection(this.userId, "workouts", workoutId);

      // Update localStorage
      const workouts = JSON.parse(localStorage.getItem("workouts") || "[]");
      const updated = workouts.filter((w) => w.id !== workoutId);
      localStorage.setItem("workouts", JSON.stringify(updated));

      return true;
    } catch (error) {
      console.error("Delete workout error:", error);
      return false;
    }
  },

  // Delete a workout history entry (sync to cloud)
  async deleteWorkoutHistory(historyId) {
    if (!this.userId || !this.syncEnabled) return false;

    try {
      await FirebaseDB.deleteFromCollection(
        this.userId,
        "workoutHistory",
        historyId
      );

      // Update localStorage
      const history = JSON.parse(
        localStorage.getItem("workoutHistory") || "[]"
      );
      const updated = history.filter((h) => h.id !== historyId);
      localStorage.setItem("workoutHistory", JSON.stringify(updated));

      return true;
    } catch (error) {
      console.error("Delete history error:", error);
      return false;
    }
  },
};

// Export for use in other files
window.CloudSync = CloudSync;
