/**
 * Stats.js - Progress Charts Module
 * Handles data aggregation and chart rendering for the stats page
 */

// Load workout history
const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");

// Extract unique exercises from history
function getUniqueExercises() {
  const exercises = new Set();

  history.forEach((workout) => {
    if (workout.prs && workout.prs.length > 0) {
      workout.prs.forEach((pr) => exercises.add(pr.exercise));
    }
  });

  return Array.from(exercises).sort();
}

// Get weight progression data for a specific exercise
function getWeightProgression(exerciseName) {
  const data = [];

  history.forEach((workout) => {
    if (workout.prs && workout.prs.length > 0) {
      const exercisePR = workout.prs.find((pr) => pr.exercise === exerciseName);
      if (exercisePR) {
        data.push({
          date: new Date(workout.completedAt),
          weight: exercisePR.weight,
          reps: exercisePR.reps,
        });
      }
    }
  });

  // Sort by date
  return data.sort((a, b) => a.date - b.date);
}

// Get weekly volume data (number of workouts per week)
function getWeeklyVolume() {
  const weeklyData = {};

  history.forEach((workout) => {
    const date = new Date(workout.completedAt);
    // Get the Monday of the week
    const monday = new Date(date);
    monday.setDate(date.getDate() - date.getDay() + 1);
    const weekKey = monday.toISOString().split("T")[0];

    if (!weeklyData[weekKey]) {
      weeklyData[weekKey] = 0;
    }
    weeklyData[weekKey]++;
  });

  // Convert to array and sort
  return Object.entries(weeklyData)
    .map(([week, count]) => ({ week, count }))
    .sort((a, b) => new Date(a.week) - new Date(b.week))
    .slice(-8); // Last 8 weeks
}

// Get body weight data
function getBodyWeightData() {
  const measurements = JSON.parse(
    localStorage.getItem("bodyMeasurements") || "[]"
  );
  return measurements
    .map((m) => ({
      date: new Date(m.date),
      weight: m.weight,
    }))
    .sort((a, b) => a.date - b.date);
}

// Chart instances
let weightChart = null;
let volumeChart = null;
let bodyWeightChart = null;

// Render weight progression chart
function renderWeightChart(exerciseName) {
  const ctx = document.getElementById("weightChart").getContext("2d");
  const data = getWeightProgression(exerciseName);

  if (weightChart) {
    weightChart.destroy();
  }

  if (data.length === 0) {
    // Show empty state
    ctx.font = "16px Inter";
    ctx.fillStyle = "#888";
    ctx.textAlign = "center";
    ctx.fillText(
      "No data available for this exercise",
      ctx.canvas.width / 2,
      ctx.canvas.height / 2
    );
    return;
  }

  weightChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) =>
        d.date.toLocaleDateString("en-GB", { month: "short", day: "numeric" })
      ),
      datasets: [
        {
          label: "Max Weight (kg)",
          data: data.map((d) => d.weight),
          borderColor: "#ffd700",
          backgroundColor: "rgba(255, 215, 0, 0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const point = data[context.dataIndex];
              return `${point.weight}kg × ${point.reps} reps`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            color: "#888",
          },
          grid: {
            color: "#333",
          },
        },
        x: {
          ticks: {
            color: "#888",
          },
          grid: {
            color: "#333",
          },
        },
      },
    },
  });
}

// Render weekly volume chart
function renderVolumeChart() {
  const ctx = document.getElementById("volumeChart").getContext("2d");
  const data = getWeeklyVolume();

  if (volumeChart) {
    volumeChart.destroy();
  }

  if (data.length === 0) {
    ctx.font = "16px Inter";
    ctx.fillStyle = "#888";
    ctx.textAlign = "center";
    ctx.fillText(
      "No workout data available",
      ctx.canvas.width / 2,
      ctx.canvas.height / 2
    );
    return;
  }

  volumeChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.map((d) => {
        const date = new Date(d.week);
        return date.toLocaleDateString("en-GB", {
          month: "short",
          day: "numeric",
        });
      }),
      datasets: [
        {
          label: "Workouts",
          data: data.map((d) => d.count),
          backgroundColor: "rgba(255, 215, 0, 0.8)",
          borderColor: "#ffd700",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: "#888",
            stepSize: 1,
          },
          grid: {
            color: "#333",
          },
        },
        x: {
          ticks: {
            color: "#888",
          },
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

// Render body weight chart
function renderBodyWeightChart() {
  const canvas = document.getElementById("bodyWeightChart");
  if (!canvas) return; // Chart not on this page

  const ctx = canvas.getContext("2d");
  const data = getBodyWeightData();

  if (bodyWeightChart) {
    bodyWeightChart.destroy();
  }

  if (data.length === 0) {
    ctx.font = "16px Inter";
    ctx.fillStyle = "#888";
    ctx.textAlign = "center";
    ctx.fillText(
      "No body weight data available",
      ctx.canvas.width / 2,
      ctx.canvas.height / 2
    );
    return;
  }

  bodyWeightChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map((d) =>
        d.date.toLocaleDateString("en-GB", { month: "short", day: "numeric" })
      ),
      datasets: [
        {
          label: "Weight (kg)",
          data: data.map((d) => d.weight),
          borderColor: "#4cff4c",
          backgroundColor: "rgba(76, 255, 76, 0.1)",
          tension: 0.3,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            color: "#888",
          },
          grid: {
            color: "#333",
          },
        },
        x: {
          ticks: {
            color: "#888",
          },
          grid: {
            color: "#333",
          },
        },
      },
    },
  });
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Populate exercise selector
  const exercises = getUniqueExercises();
  const selector = document.getElementById("exerciseSelector");

  exercises.forEach((exercise) => {
    const option = document.createElement("option");
    option.value = exercise;
    option.textContent = exercise;
    selector.appendChild(option);
  });

  // Set up event listener
  selector.addEventListener("change", (e) => {
    if (e.target.value) {
      renderWeightChart(e.target.value);
    }
  });

  // Render volume chart immediately
  renderVolumeChart();

  // Render body weight chart
  renderBodyWeightChart();

  // If there are exercises, select the first one
  if (exercises.length > 0) {
    selector.value = exercises[0];
    renderWeightChart(exercises[0]);
  }
});
