/**
 * Firebase Configuration
 *
 * SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project (or use existing)
 * 3. Enable Authentication > Sign-in methods > Email/Password and Google
 * 4. Create Firestore Database (start in production mode)
 * 5. Go to Project Settings > General > Your apps > Add web app
 * 6. Copy the firebaseConfig object and replace the placeholder below
 */

// ===== REPLACE THIS WITH YOUR FIREBASE CONFIG =====
const firebaseConfig = {
  apiKey: "AIzaSyBsLPoQxrIC6GQE67nIEYTkUamKkhofstU",
  authDomain: "progress-tracker-67400.firebaseapp.com",
  projectId: "progress-tracker-67400",
  storageBucket: "progress-tracker-67400.firebasestorage.app",
  messagingSenderId: "258010189564",
  appId: "1:258010189564:web:b230c88d1e388d74d45179",
  measurementId: "G-GWV0MNDJ30",
};
// ===================================================

// Initialize Firebase
let firebaseApp;
let auth;
let db;

try {
  // Check if Firebase is already initialized
  if (!firebase.apps || firebase.apps.length === 0) {
    firebaseApp = firebase.initializeApp(firebaseConfig);
  } else {
    firebaseApp = firebase.app();
  }

  auth = firebase.auth();
  db = firebase.firestore();

  // Enable offline persistence
  db.enablePersistence().catch((err) => {
    if (err.code === "failed-precondition") {
      console.warn("Multiple tabs open, persistence enabled in first tab only");
    } else if (err.code === "unimplemented") {
      console.warn("Browser doesn't support persistence");
    }
  });

  console.log("Firebase initialized successfully");
} catch (error) {
  console.error("Firebase initialization error:", error);
}

// Helper functions for database operations
const FirebaseDB = {
  // Get user's document reference
  getUserDoc(userId) {
    return db.collection("users").doc(userId);
  },

  // Get a collection for the current user
  getUserCollection(userId, collectionName) {
    return this.getUserDoc(userId).collection(collectionName);
  },

  // Save data to user's collection
  async saveToCollection(userId, collectionName, docId, data) {
    try {
      await this.getUserCollection(userId, collectionName)
        .doc(docId)
        .set(data, { merge: true });
      return true;
    } catch (error) {
      console.error(`Error saving to ${collectionName}:`, error);
      throw error;
    }
  },

  // Get all documents from a user's collection
  async getCollection(userId, collectionName) {
    try {
      const snapshot = await this.getUserCollection(
        userId,
        collectionName
      ).get();
      const data = {};
      snapshot.forEach((doc) => {
        data[doc.id] = doc.data();
      });
      return data;
    } catch (error) {
      console.error(`Error getting ${collectionName}:`, error);
      throw error;
    }
  },

  // Delete a document from user's collection
  async deleteFromCollection(userId, collectionName, docId) {
    try {
      await this.getUserCollection(userId, collectionName).doc(docId).delete();
      return true;
    } catch (error) {
      console.error(`Error deleting from ${collectionName}:`, error);
      throw error;
    }
  },

  // Listen for changes in a collection (real-time sync)
  listenToCollection(userId, collectionName, callback) {
    return this.getUserCollection(userId, collectionName).onSnapshot(
      (snapshot) => {
        const data = {};
        snapshot.forEach((doc) => {
          data[doc.id] = doc.data();
        });
        callback(data);
      },
      (error) => {
        console.error(`Error listening to ${collectionName}:`, error);
      }
    );
  },
};

// Export for use in other files
window.FirebaseDB = FirebaseDB;
window.firebaseAuth = auth;
window.firebaseDb = db;
