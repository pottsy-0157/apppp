/**
 * Workout Frequency Heatmap
 * Generates a GitHub-style contribution graph for workout consistency
 */

const WorkoutHeatmap = {
  render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
    const workoutDates = new Set(
      history.map((w) => new Date(w.completedAt).toISOString().split("T")[0])
    );

    // Generate last 365 days
    const today = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    let html = '<div class="heatmap-grid">';

    // Add day labels (Mon, Wed, Fri)
    html += '<div class="heatmap-days">';
    html += "<span>Mon</span><span>Wed</span><span>Fri</span>";
    html += "</div>";

    html += '<div class="heatmap-weeks">';

    let currentDate = new Date(oneYearAgo);
    // Align to previous Sunday to start the grid correctly
    currentDate.setDate(currentDate.getDate() - currentDate.getDay());

    while (currentDate <= today) {
      html += '<div class="heatmap-week">';

      for (let i = 0; i < 7; i++) {
        const dateStr = currentDate.toISOString().split("T")[0];
        const workouts = history.filter(
          (w) => new Date(w.completedAt).toISOString().split("T")[0] === dateStr
        );
        const hasWorkout = workouts.length > 0;
        const intensity = this.getIntensity(dateStr, history);

        // Tooltip text
        const dateFormatted = currentDate.toLocaleDateString("en-GB", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        });

        let tooltip = `${
          hasWorkout ? "Workout completed" : "No workout"
        } on ${dateFormatted}`;

        if (hasWorkout) {
          const notes = workouts
            .map((w) => (w.notes ? `• ${w.notes}` : ""))
            .filter((n) => n)
            .join("\n");
          if (notes) {
            tooltip += `\n${notes}`;
          }
        }

        html += `<div class="heatmap-cell ${hasWorkout ? "active" : ""}" 
                      data-intensity="${intensity}" 
                      title="${tooltip}"></div>`;

        currentDate.setDate(currentDate.getDate() + 1);
      }

      html += "</div>";
    }

    html += "</div></div>";

    // Add legend
    html += `
      <div class="heatmap-legend">
        <span>Less</span>
        <div class="heatmap-cell" data-intensity="0"></div>
        <div class="heatmap-cell" data-intensity="1"></div>
        <div class="heatmap-cell" data-intensity="2"></div>
        <div class="heatmap-cell" data-intensity="3"></div>
        <span>More</span>
      </div>
    `;

    container.innerHTML = html;
  },

  getIntensity(dateStr, history) {
    // Calculate intensity based on volume/duration if needed
    // For now, simple binary or count based
    const workoutsOnDay = history.filter(
      (w) => new Date(w.completedAt).toISOString().split("T")[0] === dateStr
    );

    if (workoutsOnDay.length === 0) return 0;
    if (workoutsOnDay.length === 1) return 1;
    if (workoutsOnDay.length === 2) return 2;
    return 3;
  },
};

// Auto-init if container exists
document.addEventListener("DOMContentLoaded", () => {
  WorkoutHeatmap.render("heatmapContainer");
});
