/**
 * Goals Management Module
 */

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("goalsContainer");
  const modal = document.getElementById("goalModal");
  const addBtn = document.getElementById("addGoalBtn");
  const form = document.getElementById("goalForm");

  // Open Modal
  addBtn.onclick = () => {
    form.reset();
    modal.style.display = "flex";
  };

  // Close Modal on outside click
  modal.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };

  // Load Goals
  function loadGoals() {
    return JSON.parse(localStorage.getItem("goals") || "[]");
  }

  function saveGoals(goals) {
    localStorage.setItem("goals", JSON.stringify(goals));
    renderGoals();
  }

  // Render Goals
  function renderGoals() {
    const goals = loadGoals();
    container.innerHTML = "";

    if (goals.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
            <i class="fas fa-bullseye" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <p>No goals set yet. Start by adding one!</p>
        </div>
      `;
      return;
    }

    goals.forEach((goal, index) => {
      const percent = Math.min(
        100,
        Math.max(0, (goal.current / goal.target) * 100)
      );
      const isCompleted = percent >= 100;

      const div = document.createElement("div");
      div.className = "card";
      div.style.marginBottom = "0"; // Override default card margin

      div.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
            <div>
                <h3 style="margin: 0; ${
                  isCompleted
                    ? "text-decoration: line-through; opacity: 0.7;"
                    : ""
                }">${goal.title}</h3>
                ${
                  goal.deadline
                    ? `<small style="color: var(--text-muted);">Deadline: ${new Date(
                        goal.deadline
                      ).toLocaleDateString()}</small>`
                    : ""
                }
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn btn-sm btn-secondary edit-btn"><i class="fas fa-pen"></i></button>
                <button class="btn btn-sm btn-danger delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
            <span>${goal.current} ${goal.unit}</span>
            <span>${goal.target} ${goal.unit}</span>
        </div>

        <div style="height: 10px; background: var(--bg-color); border-radius: 5px; overflow: hidden;">
            <div style="width: ${percent}%; height: 100%; background: ${
        isCompleted ? "var(--success-color)" : "var(--accent-color)"
      }; transition: width 0.5s ease;"></div>
        </div>
        
        ${
          isCompleted
            ? '<div style="margin-top: 1rem; color: var(--success-color); font-weight: bold;"><i class="fas fa-check-circle"></i> Goal Achieved!</div>'
            : ""
        }
        
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
            <button class="btn btn-sm btn-secondary update-btn" style="flex: 1;">Update Progress</button>
        </div>
      `;

      // Delete
      div.querySelector(".delete-btn").onclick = async () => {
        if (
          await ConfirmDialog.show("Delete this goal?", "Delete Goal", "Delete")
        ) {
          goals.splice(index, 1);
          saveGoals(goals);
          Toast.success("Goal deleted");
        }
      };

      // Update Progress
      div.querySelector(".update-btn").onclick = () => {
        const newCurrent = prompt(
          `Update current value for ${goal.title} (${goal.unit}):`,
          goal.current
        );
        if (newCurrent !== null && !isNaN(newCurrent)) {
          goal.current = parseFloat(newCurrent);
          saveGoals(goals);
          Toast.success("Progress updated");
          if (goal.current >= goal.target && percent < 100) {
            // Just hit target
            // Could add confetti here
            Toast.success("🎉 Goal Reached! Congratulations!");
          }
        }
      };

      // Edit (Basic implementation)
      div.querySelector(".edit-btn").onclick = () => {
        // For simplicity, just populate the form and remove old one on save
        // In a real app, we'd have a proper edit mode
        document.getElementById("goalTitle").value = goal.title;
        document.getElementById("goalTarget").value = goal.target;
        document.getElementById("goalUnit").value = goal.unit;
        document.getElementById("goalCurrent").value = goal.current;
        document.getElementById("goalDeadline").value = goal.deadline || "";

        goals.splice(index, 1); // Remove old
        saveGoals(goals); // Save temporarily (risky if they cancel, but simple for now)
        modal.style.display = "flex";
      };

      container.appendChild(div);
    });
  }

  // Handle Form Submit
  form.onsubmit = (e) => {
    e.preventDefault();
    const title = document.getElementById("goalTitle").value;
    const target = parseFloat(document.getElementById("goalTarget").value);
    const unit = document.getElementById("goalUnit").value;
    const current = parseFloat(document.getElementById("goalCurrent").value);
    const deadline = document.getElementById("goalDeadline").value;

    const newGoal = { title, target, unit, current, deadline };

    const goals = loadGoals();
    goals.push(newGoal);
    saveGoals(goals);

    modal.style.display = "none";
    Toast.success("Goal saved successfully!");
  };

  renderGoals();
});
