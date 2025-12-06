/**
 * Smart Recommendations Module
 * Analyzes workout history to provide training suggestions
 */

document.addEventListener("DOMContentLoaded", () => {
  renderRecommendations();
});

function renderRecommendations() {
  const container = document.getElementById("recommendationsContainer");
  if (!container) return;

  const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
  const recommendations = generateRecommendations(history);

  if (recommendations.length === 0) {
    container.innerHTML = `
      <div class="recommendation-card empty">
        <i class="fas fa-check-circle"></i>
        <p>You're on track! Keep up the good work.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = recommendations
    .map(
      (rec) => `
    <div class="recommendation-card ${rec.type}">
      <div class="rec-icon">
        <i class="fas ${rec.icon}"></i>
      </div>
      <div class="rec-content">
        <h4>${rec.title}</h4>
        <p>${rec.message}</p>
      </div>
    </div>
  `
    )
    .join("");
}

function generateRecommendations(history) {
  const recs = [];
  const now = new Date();

  // 1. Consistency Check
  if (history.length > 0) {
    const lastWorkout = new Date(history[0].completedAt);
    const daysSince = Math.floor((now - lastWorkout) / (1000 * 60 * 60 * 24));

    if (daysSince > 3) {
      recs.push({
        type: "warning",
        icon: "fa-clock",
        title: "Time to Train!",
        message: `It's been ${daysSince} days since your last session. Let's get back to it!`,
      });
    }
  } else {
    recs.push({
      type: "info",
      icon: "fa-play",
      title: "Start Your Journey",
      message: "Complete your first workout to unlock insights.",
    });
    return recs; // No other recs possible without history
  }

  // 2. Progressive Overload (Simple Logic)
  // Find the most recent exercise and suggest a small increase
  const lastSession = history[0];
  if (lastSession && lastSession.exercises) {
    // This is a simplified parser since exercises are stored as a string
    // In a real app, we'd parse the string more robustly
    const lines = lastSession.exercises.split("\n");
    const firstExercise = lines.find(
      (l) => l.includes("kg") || l.includes("lbs")
    );

    if (firstExercise) {
      recs.push({
        type: "success",
        icon: "fa-arrow-trend-up",
        title: "Progressive Overload",
        message: `You crushed "${firstExercise.trim()}" last time. Try adding 2.5kg/5lbs today!`,
      });
    }
  }

  // 3. Neglected Muscle Groups (Mock logic for now as we don't strictly tag muscles in history yet)
  // We could infer from workout names if they follow "Push", "Pull", "Legs" etc.
  const recentNames = history.slice(0, 5).map((w) => w.name.toLowerCase());
  const hasLegs = recentNames.some(
    (n) => n.includes("leg") || n.includes("squat")
  );

  if (!hasLegs && history.length >= 3) {
    recs.push({
      type: "info",
      icon: "fa-person-running",
      title: "Don't Skip Leg Day",
      message: "We haven't seen a Leg workout recently. Time to squat?",
    });
  }

  return recs;
}
