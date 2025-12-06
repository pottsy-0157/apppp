/**
 * Sharing Module
 * Handles sharing workout summaries via Web Share API or Clipboard
 */

const Share = {
  async shareWorkout(workout) {
    const text = this.generateSummary(workout);

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Workout",
          text: text,
        });
        Toast.show("Workout shared successfully!", "success");
      } catch (err) {
        console.error("Error sharing:", err);
        // Fallback to clipboard if user cancelled or share failed (but usually share API handles UI)
      }
    } else {
      this.copyToClipboard(text);
    }
  },

  generateSummary(workout) {
    const date = new Date(workout.completedAt).toLocaleDateString();
    const exerciseCount = workout.exercises
      ? workout.exercises.split("\n").filter((l) => l.trim()).length
      : 0;

    return `🏋️‍♂️ Workout Complete!
📅 ${date}
💪 ${workout.name}
⏱️ ${workout.duration ? Math.floor(workout.duration / 60) + " mins" : "N/A"}
📊 ${exerciseCount} Exercises

Tracked with #ProgressTracker`;
  },

  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      Toast.show("Summary copied to clipboard!", "success");
    } catch (err) {
      Toast.show("Failed to copy summary.", "error");
    }
  },
};

// Expose to window
window.Share = Share;
