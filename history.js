document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("historyContainer");

  function formatDuration(seconds) {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function render() {
    const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
    container.innerHTML = "";

    if (!history.length) {
      container.innerHTML = `<p class="no-history">No past workouts found.</p>`;
      return;
    }

    // Reverse to show newest first
    history
      .slice()
      .reverse()
      .forEach((w, idx) => {
        // Calculate real index for deletion
        const realIndex = history.length - 1 - idx;

        const card = document.createElement("div");
        card.className = "workout-card";

        const dateStr = new Date(
          w.completedAt || w.createdAt || Date.now()
        ).toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        card.innerHTML = `
        <div class="workout-header">
          <h2>${w.name || "Unnamed Workout"}</h2>
          <span class="workout-date">${dateStr}</span>
        </div>
        <div class="workout-details">
          <div class="detail-row"><strong>Type:</strong> ${
            w.type || "Generic"
          }</div>
          <div class="detail-row">${w.details || "No details recorded."}</div>
          ${
            w.notes
              ? `<div class="workout-notes"><strong>Notes:</strong> ${w.notes}</div>`
              : ""
          }
          <div class="duration-badge">⏱ ${formatDuration(w.duration || 0)}</div>
          ${
            w.prs && w.prs.length > 0
              ? `<div class="pr-badge">🏆 ${w.prs.length} New PR${
                  w.prs.length > 1 ? "s" : ""
                }!</div>
                 <div class="pr-list">
                   ${w.prs
                     .map(
                       (pr) =>
                         `<div>${pr.exercise}: ${pr.weight}kg x ${pr.reps}</div>`
                     )
                     .join("")}
                 </div>`
              : ""
          }
          <button class="delete-btn">Delete Workout</button>
        </div>
      `;

        // Toggle details
        const header = card.querySelector(".workout-header");
        const details = card.querySelector(".workout-details");
        header.addEventListener("click", () => {
          details.classList.toggle("open");
        });

        // Delete action
        const delBtn = card.querySelector(".delete-btn");
        delBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          const confirmed = await ConfirmDialog.show(
            "Are you sure you want to delete this workout?",
            "Delete History",
            "Delete"
          );
          if (confirmed) {
            history.splice(realIndex, 1);
            localStorage.setItem("workoutHistory", JSON.stringify(history));
            render();
            Toast.success("Workout deleted from history");
          }
        });

        container.appendChild(card);
      });
  }

  render();
});
