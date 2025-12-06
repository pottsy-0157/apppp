/**
 * Authentication Module
 * Handles user authentication, session management, and data migration
 */

const Auth = {
  currentUser: null,
  authListeners: [],

  // Initialize auth state listener
  init() {
    if (!window.firebaseAuth) {
      console.error("Firebase Auth not initialized");
      return;
    }

    // Listen for auth state changes
    firebaseAuth.onAuthStateChanged(async (user) => {
      this.currentUser = user;

      if (user) {
        console.log("User signed in:", user.email);

        // Migrate localStorage data to cloud on first login
        await this.migrateLocalDataToCloud(user.uid);

        // Initialize cloud sync
        if (window.CloudSync) {
          CloudSync.init(user.uid);
        }

        // Notify listeners
        this.notifyListeners(user);
      } else {
        console.log("User signed out");

        // Stop cloud sync
        if (window.CloudSync) {
          CloudSync.stop();
        }

        // Notify listeners
        this.notifyListeners(null);
      }
    });
  },

  // Add listener for auth state changes
  onAuthStateChange(callback) {
    this.authListeners.push(callback);
    // Immediately call with current state
    if (this.currentUser !== null) {
      callback(this.currentUser);
    }
  },

  // Notify all listeners
  notifyListeners(user) {
    this.authListeners.forEach((callback) => callback(user));
  },

  // Get current user
  getCurrentUser() {
    return firebaseAuth.currentUser;
  },

  // Sign in with email and password
  async signInWithEmail(email, password, rememberMe = true) {
    try {
      // Set persistence
      const persistence = rememberMe
        ? firebase.auth.Auth.Persistence.LOCAL
        : firebase.auth.Auth.Persistence.SESSION;

      await firebaseAuth.setPersistence(persistence);

      const result = await firebaseAuth.signInWithEmailAndPassword(
        email,
        password
      );

      console.log("Sign in successful");

      // Redirect to workouts page
      window.location.href = "workouts.html";

      return result.user;
    } catch (error) {
      console.error("Sign in error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Sign up with email and password
  async signUpWithEmail(email, password) {
    try {
      // Set to persistent login by default
      await firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

      const result = await firebaseAuth.createUserWithEmailAndPassword(
        email,
        password
      );

      console.log("Sign up successful");

      // Redirect to workouts page
      window.location.href = "workouts.html";

      return result.user;
    } catch (error) {
      console.error("Sign up error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Sign in with Google
  async signInWithGoogle() {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();

      // Set to persistent login
      await firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

      const result = await firebaseAuth.signInWithPopup(provider);

      console.log("Google sign in successful");

      // Redirect to workouts page
      window.location.href = "workouts.html";

      return result.user;
    } catch (error) {
      console.error("Google sign in error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Sign out
  async signOut() {
    try {
      await firebaseAuth.signOut();

      console.log("Sign out successful");

      // Redirect to login page
      window.location.href = "login.html";
    } catch (error) {
      console.error("Sign out error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Reset password
  async resetPassword(email) {
    try {
      await firebaseAuth.sendPasswordResetEmail(email);
      console.log("Password reset email sent");
    } catch (error) {
      console.error("Password reset error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Update password
  async updatePassword(newPassword) {
    try {
      const user = firebaseAuth.currentUser;
      if (!user) throw new Error("No user signed in");

      await user.updatePassword(newPassword);
      console.log("Password updated successfully");
    } catch (error) {
      console.error("Password update error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Delete account
  async deleteAccount() {
    try {
      const user = firebaseAuth.currentUser;
      if (!user) throw new Error("No user signed in");

      // Delete user data from Firestore
      if (window.FirebaseDB) {
        const userId = user.uid;
        const collections = [
          "workouts",
          "workoutHistory",
          "bodyMeasurements",
          "personalRecords",
          "settings",
        ];

        for (const collectionName of collections) {
          const snapshot = await FirebaseDB.getUserCollection(
            userId,
            collectionName
          ).get();
          const batch = firebaseDb.batch();
          snapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
          });
          await batch.commit();
        }
      }

      // Delete user account
      await user.delete();

      console.log("Account deleted successfully");

      // Clear localStorage
      localStorage.clear();

      // Redirect to login
      window.location.href = "login.html";
    } catch (error) {
      console.error("Delete account error:", error);
      throw this.handleAuthError(error);
    }
  },

  // Migrate localStorage data to cloud (on first login)
  async migrateLocalDataToCloud(userId) {
    try {
      // Check if migration already happened
      const migrationKey = `migrated_${userId}`;
      if (localStorage.getItem(migrationKey)) {
        console.log("Data already migrated for this user");
        return;
      }

      console.log("Migrating localStorage data to cloud...");

      // Get all localStorage data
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

      // Upload to Firestore
      if (window.FirebaseDB) {
        // Migrate workouts
        for (const workout of workouts) {
          const id =
            workout.id ||
            Date.now().toString() + Math.random().toString(36).substr(2, 9);
          await FirebaseDB.saveToCollection(userId, "workouts", id, {
            ...workout,
            id,
          });
        }

        // Migrate workout history
        for (const history of workoutHistory) {
          const id =
            history.id ||
            Date.now().toString() + Math.random().toString(36).substr(2, 9);
          await FirebaseDB.saveToCollection(userId, "workoutHistory", id, {
            ...history,
            id,
          });
        }

        // Migrate body measurements
        for (const measurement of bodyMeasurements) {
          const id =
            measurement.id || measurement.date || Date.now().toString();
          await FirebaseDB.saveToCollection(userId, "bodyMeasurements", id, {
            ...measurement,
            id,
          });
        }

        // Migrate personal records
        for (const [exercise, record] of Object.entries(personalRecords)) {
          await FirebaseDB.saveToCollection(
            userId,
            "personalRecords",
            exercise,
            record
          );
        }

        // Save theme
        await FirebaseDB.saveToCollection(userId, "settings", "theme", {
          value: theme,
        });

        console.log("Migration complete!");
      }

      // Mark migration as complete
      localStorage.setItem(migrationKey, "true");
    } catch (error) {
      console.error("Migration error:", error);
      // Don't throw - migration failure shouldn't block login
    }
  },

  // Handle Firebase auth errors
  handleAuthError(error) {
    const errorMessages = {
      "auth/email-already-in-use": "This email is already registered",
      "auth/invalid-email": "Invalid email address",
      "auth/operation-not-allowed": "Operation not allowed",
      "auth/weak-password": "Password is too weak (min 6 characters)",
      "auth/user-disabled": "This account has been disabled",
      "auth/user-not-found": "No account found with this email",
      "auth/wrong-password": "Incorrect password",
      "auth/too-many-requests": "Too many failed attempts. Try again later",
      "auth/network-request-failed": "Network error. Check your connection",
      "auth/popup-closed-by-user": "Sign in cancelled",
      "auth/cancelled-popup-request": "Sign in cancelled",
      "auth/popup-blocked": "Popup blocked by browser. Please allow popups",
    };

    const message =
      errorMessages[error.code] || error.message || "Authentication failed";
    return new Error(message);
  },

  // Require authentication (call on protected pages)
  requireAuth() {
    const user = this.getCurrentUser();
    if (!user) {
      // Not logged in - redirect to login
      window.location.href = "login.html";
      return false;
    }
    return true;
  },
};

// Initialize auth when script loads
if (window.firebaseAuth) {
  Auth.init();
}

// Export for use in other files
window.Auth = Auth;
