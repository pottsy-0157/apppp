/**
 * Reports Module
 * Generate weekly and monthly workout reports
 */

const Reports = {
  // Get date range for this week
  getThisWeek() {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { start: monday, end: sunday };
  },

  // Get date range for this month
  getThisMonth() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );
    return { start, end };
  },

  // Filter workouts by date range
  filterByDateRange(workouts, start, end) {
    return workouts.filter((w) => {
      const date = new Date(w.completedAt);
      return date >= start && date <= end;
    });
  },

  // Generate weekly report
  generateWeeklyReport() {
    const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
    const { start, end } = this.getThisWeek();
    const weekWorkouts = this.filterByDateRange(history, start, end);

    const totalWorkouts = weekWorkouts.length;
    const totalTime = weekWorkouts.reduce(
      (sum, w) => sum + (w.duration || 0),
      0
    );
    const totalHours = Math.floor(totalTime / 3600);
    const totalMinutes = Math.floor((totalTime % 3600) / 60);

    // Count PRs
    const totalPRs = weekWorkouts.reduce(
      (sum, w) => sum + (w.prs?.length || 0),
      0
    );

    // Get unique exercises
    const exercises = new Set();
    weekWorkouts.forEach((w) => {
      if (w.prs) w.prs.forEach((pr) => exercises.add(pr.exercise));
    });

    return {
      period: "This Week",
      startDate: start.toLocaleDateString(),
      endDate: end.toLocaleDateString(),
      totalWorkouts,
      totalTime: `${totalHours}h ${totalMinutes}m`,
      totalPRs,
      uniqueExercises: exercises.size,
      workouts: weekWorkouts,
      avgWorkoutsPerDay: (totalWorkouts / 7).toFixed(1),
    };
  },

  // Generate monthly report
  generateMonthlyReport() {
    const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
    const { start, end } = this.getThisMonth();
    const monthWorkouts = this.filterByDateRange(history, start, end);

    const totalWorkouts = monthWorkouts.length;
    const totalTime = monthWorkouts.reduce(
      (sum, w) => sum + (w.duration || 0),
      0
    );
    const totalHours = Math.floor(totalTime / 3600);
    const totalMinutes = Math.floor((totalTime % 3600) / 60);

    // Count PRs
    const totalPRs = monthWorkouts.reduce(
      (sum, w) => sum + (w.prs?.length || 0),
      0
    );

    // Get unique exercises
    const exercises = new Set();
    monthWorkouts.forEach((w) => {
      if (w.prs) w.prs.forEach((pr) => exercises.add(pr.exercise));
    });

    // Calculate days in month
    const daysInMonth = new Date(
      start.getFullYear(),
      start.getMonth() + 1,
      0
    ).getDate();

    // Get most active day
    const dayCount = {};
    monthWorkouts.forEach((w) => {
      const day = new Date(w.completedAt).toLocaleDateString("en-GB", {
        weekday: "long",
      });
      dayCount[day] = (dayCount[day] || 0) + 1;
    });
    const mostActiveDay =
      Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    return {
      period: start.toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      }),
      startDate: start.toLocaleDateString(),
      endDate: end.toLocaleDateString(),
      totalWorkouts,
      totalTime: `${totalHours}h ${totalMinutes}m`,
      totalPRs,
      uniqueExercises: exercises.size,
      workouts: monthWorkouts,
      avgWorkoutsPerWeek: ((totalWorkouts / daysInMonth) * 7).toFixed(1),
      mostActiveDay,
    };
  },

  // Export report as text
  exportReport(report) {
    let text = `=== ${report.period} Workout Report ===\n\n`;
    text += `Period: ${report.startDate} - ${report.endDate}\n\n`;
    text += `📊 SUMMARY\n`;
    text += `Total Workouts: ${report.totalWorkouts}\n`;
    text += `Total Time: ${report.totalTime}\n`;
    text += `Personal Records: ${report.totalPRs}\n`;
    text += `Unique Exercises: ${report.uniqueExercises}\n`;

    if (report.avgWorkoutsPerDay) {
      text += `Avg Workouts/Day: ${report.avgWorkoutsPerDay}\n`;
    }
    if (report.avgWorkoutsPerWeek) {
      text += `Avg Workouts/Week: ${report.avgWorkoutsPerWeek}\n`;
    }
    if (report.mostActiveDay) {
      text += `Most Active Day: ${report.mostActiveDay}\n`;
    }

    text += `\n📝 WORKOUT LOG\n\n`;
    report.workouts.forEach((w, i) => {
      const date = new Date(w.completedAt).toLocaleDateString();
      const duration = Math.floor((w.duration || 0) / 60);
      text += `${i + 1}. ${w.name} - ${date} (${duration} min)\n`;
      if (w.prs && w.prs.length > 0) {
        text += `   PRs: ${w.prs
          .map((pr) => `${pr.exercise} ${pr.weight}kg x${pr.reps}`)
          .join(", ")}\n`;
      }
      if (w.notes) {
        text += `   Notes: ${w.notes}\n`;
      }
      text += "\n";
    });

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `workout-report-${report.period
      .toLowerCase()
      .replace(/\s+/g, "-")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (window.Toast) {
      Toast.success("Report exported!");
    }
  },
};

window.Reports = Reports;
