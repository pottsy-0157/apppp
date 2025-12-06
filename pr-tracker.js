/**
 * Personal Records (PR) Tracker
 * Tracks and manages personal records for exercises
 */

const PRTracker = {
  // Check if a new weight/reps combo is a PR
  checkPR(exerciseName, weight, reps) {
    const prs = JSON.parse(localStorage.getItem("personalRecords") || "{}");
    const currentPR = prs[exerciseName];

    if (!currentPR) {
      return true; // First time doing this exercise
    }

    // Check if weight is higher, or same weight with more reps
    if (weight > currentPR.weight) {
      return true;
    }

    if (weight === currentPR.weight && reps > currentPR.reps) {
      return true;
    }

    return false;
  },

  // Save a new PR
  savePR(exerciseName, weight, reps) {
    const prs = JSON.parse(localStorage.getItem("personalRecords") || "{}");

    prs[exerciseName] = {
      weight: weight,
      reps: reps,
      date: new Date().toISOString(),
    };

    localStorage.setItem("personalRecords", JSON.stringify(prs));
  },

  // Get PR for a specific exercise
  getPR(exerciseName) {
    const prs = JSON.parse(localStorage.getItem("personalRecords") || "{}");
    return prs[exerciseName] || null;
  },

  // Get all PRs
  getAllPRs() {
    return JSON.parse(localStorage.getItem("personalRecords") || "{}");
  },
};

window.PRTracker = PRTracker;
