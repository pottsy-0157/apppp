/**
 * Challenges & Leaderboard Module
 * Tracks local challenges and Personal Records
 */

document.addEventListener("DOMContentLoaded", () => {
  renderChallenges();
  renderPRLeaderboard();
});

function renderChallenges() {
  const container = document.getElementById("challengesContainer");
  if (!container) return;

  const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
  const streak = calculateStreak(history);
  const totalWorkouts = history.length;

  const challenges = [
    {
      title: "Consistency King",
      desc: "Maintain a 3-day workout streak",
      target: 3,
      current: streak,
      icon: "fa-fire",
    },
    {
      title: "Century Club",
      desc: "Complete 100 total workouts",
      target: 100,
      current: totalWorkouts,
      icon: "fa-medal",
    },
    {
      title: "Weekend Warrior",
      desc: "Complete a workout on Saturday or Sunday",
      target: 1,
      current: isWeekendWarrior(history) ? 1 : 0,
      icon: "fa-calendar-check",
    },
  ];

  container.innerHTML = challenges
    .map((c) => {
      const progress = Math.min((c.current / c.target) * 100, 100);
      const isCompleted = c.current >= c.target;
      return `
        <div class="challenge-card ${isCompleted ? "completed" : ""}">
            <div class="challenge-icon">
                <i class="fas ${c.icon}"></i>
            </div>
            <div class="challenge-info">
                <h4>${c.title}</h4>
                <p>${c.desc}</p>
                <div class="challenge-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <span class="progress-text">${c.current} / ${
        c.target
      }</span>
                </div>
            </div>
            ${
              isCompleted
                ? '<div class="challenge-badge"><i class="fas fa-check"></i></div>'
                : ""
            }
        </div>
    `;
    })
    .join("");
}

function renderPRLeaderboard() {
  const container = document.getElementById("prContainer");
  if (!container) return;

  const prs = JSON.parse(localStorage.getItem("personalRecords") || "{}");

  // Convert object to array and sort by weight (descending) - simplified logic
  // In reality, comparing Squat weight to Curl weight isn't fair, but we'll list top tracked PRs
  const prList = Object.entries(prs).map(([name, weight]) => ({
    name,
    weight: parseFloat(weight),
  }));

  // Sort by weight just to have an order
  prList.sort((a, b) => b.weight - a.weight);

  if (prList.length === 0) {
    container.innerHTML =
      "<p class='text-muted'>No PRs recorded yet. Go lift heavy!</p>";
    return;
  }

  container.innerHTML = prList
    .slice(0, 5) // Top 5
    .map(
      (pr, index) => `
    <div class="leaderboard-item">
        <div class="rank">#${index + 1}</div>
        <div class="pr-details">
            <div class="pr-name">${pr.name}</div>
            <div class="pr-weight">${pr.weight} <small>kg/lbs</small></div>
        </div>
        <div class="trophy">
            ${
              index === 0
                ? '<i class="fas fa-trophy" style="color: gold;"></i>'
                : ""
            }
            ${
              index === 1
                ? '<i class="fas fa-trophy" style="color: silver;"></i>'
                : ""
            }
            ${
              index === 2
                ? '<i class="fas fa-trophy" style="color: #cd7f32;"></i>'
                : ""
            }
        </div>
    </div>
  `
    )
    .join("");
}

// Helper: Calculate Streak (Duplicated from stats.js, ideally shared)
function calculateStreak(history) {
  if (history.length === 0) return 0;
  const dates = history
    .map((w) => new Date(w.completedAt).toDateString())
    .sort();
  const uniqueDates = [...new Set(dates)].sort(
    (a, b) => new Date(b) - new Date(a)
  );
  let streak = 0;
  let currentDate = new Date();
  // Allow streak to continue if workout was today OR yesterday
  // We check if the most recent workout was today or yesterday to start counting
  const lastWorkout = new Date(uniqueDates[0]);
  const diffDays = Math.floor(
    (currentDate - lastWorkout) / (1000 * 60 * 60 * 24)
  );

  if (diffDays > 1) return 0; // Streak broken

  // Simple consecutive check
  for (let i = 0; i < uniqueDates.length; i++) {
    const d1 = new Date(uniqueDates[i]);
    const d2 = new Date(uniqueDates[i + 1]);
    // If next date is 1 day before, continue
    // This logic is complex to get perfect without a library, using simplified version:
    streak++;
    if (!d2) break;
    const diff = Math.floor((d1 - d2) / (1000 * 60 * 60 * 24));
    if (diff > 1) break;
  }
  return streak;
}

function isWeekendWarrior(history) {
  if (history.length === 0) return false;
  const lastWorkout = new Date(history[0].completedAt);
  const day = lastWorkout.getDay();
  return day === 0 || day === 6; // Sunday or Saturday
}
