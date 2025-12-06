/**
 * Workout Templates Library
 * Pre-built and custom workout templates
 */

const WorkoutTemplates = {
  // Pre-built templates
  templates: {
    "push-pull-legs": {
      name: "Push Pull Legs",
      description: "3-day split focusing on push, pull, and leg movements",
      category: "Strength",
      workouts: [
        {
          day: "MONDAY",
          name: "Push Day",
          time: "60 min",
          encouragement: "Chest, shoulders, triceps!",
          exercises:
            "Bench Press 4x8-10\nOverhead Press 3x8-10\nIncline Dumbbell Press 3x10-12\nLateral Raises 3x12-15\nTricep Dips 3x10-12",
        },
        {
          day: "WEDNESDAY",
          name: "Pull Day",
          time: "60 min",
          encouragement: "Back and biceps power!",
          exercises:
            "Deadlift 4x6-8\nPull-ups 3x8-10\nBarbell Rows 3x8-10\nFace Pulls 3x12-15\nBicep Curls 3x10-12",
        },
        {
          day: "FRIDAY",
          name: "Leg Day",
          time: "60 min",
          encouragement: "Build those wheels!",
          exercises:
            "Squats 4x8-10\nRomanian Deadlifts 3x10-12\nLeg Press 3x12-15\nLeg Curls 3x12-15\nCalf Raises 4x15-20",
        },
      ],
    },
    "upper-lower": {
      name: "Upper Lower Split",
      description: "4-day split alternating upper and lower body",
      category: "Strength",
      workouts: [
        {
          day: "MONDAY",
          name: "Upper Body A",
          time: "60 min",
          encouragement: "Upper body strength!",
          exercises:
            "Bench Press 4x6-8\nBarbell Rows 4x6-8\nOverhead Press 3x8-10\nPull-ups 3x8-10\nDumbbell Curls 3x10-12",
        },
        {
          day: "TUESDAY",
          name: "Lower Body A",
          time: "60 min",
          encouragement: "Leg power!",
          exercises:
            "Squats 4x6-8\nRomanian Deadlifts 3x8-10\nLeg Press 3x10-12\nLeg Curls 3x10-12\nCalf Raises 4x12-15",
        },
        {
          day: "THURSDAY",
          name: "Upper Body B",
          time: "60 min",
          encouragement: "Build that upper body!",
          exercises:
            "Incline Bench 4x8-10\nCable Rows 4x10-12\nDumbbell Press 3x10-12\nLat Pulldown 3x10-12\nTricep Extensions 3x12-15",
        },
        {
          day: "FRIDAY",
          name: "Lower Body B",
          time: "60 min",
          encouragement: "Finish strong!",
          exercises:
            "Front Squats 4x8-10\nDeadlifts 3x6-8\nLunges 3x10-12\nLeg Extensions 3x12-15\nSeated Calf Raises 4x15-20",
        },
      ],
    },
    "full-body": {
      name: "Full Body 3x Week",
      description: "Hit every muscle group 3 times per week",
      category: "Strength",
      workouts: [
        {
          day: "MONDAY",
          name: "Full Body A",
          time: "60 min",
          encouragement: "Total body workout!",
          exercises:
            "Squats 4x8-10\nBench Press 4x8-10\nBarbell Rows 3x8-10\nOverhead Press 3x8-10\nPlanks 3x60s",
        },
        {
          day: "WEDNESDAY",
          name: "Full Body B",
          time: "60 min",
          encouragement: "Keep pushing!",
          exercises:
            "Deadlifts 4x6-8\nIncline Press 3x8-10\nPull-ups 3x8-10\nDumbbell Rows 3x10-12\nBicep Curls 3x10-12",
        },
        {
          day: "FRIDAY",
          name: "Full Body C",
          time: "60 min",
          encouragement: "Finish the week strong!",
          exercises:
            "Front Squats 3x8-10\nDumbbell Press 3x10-12\nLat Pulldown 3x10-12\nLunges 3x10-12\nCore Circuit 3 rounds",
        },
      ],
    },
    "beginner-strength": {
      name: "Beginner Strength",
      description: "Perfect for those new to strength training",
      category: "Beginner",
      workouts: [
        {
          day: "MONDAY",
          name: "Full Body Basics",
          time: "45 min",
          encouragement: "Start your journey!",
          exercises:
            "Goblet Squats 3x10\nPush-ups 3x8-12\nDumbbell Rows 3x10\nPlanks 3x30s",
        },
        {
          day: "WEDNESDAY",
          name: "Lower Focus",
          time: "45 min",
          encouragement: "Build that foundation!",
          exercises:
            "Bodyweight Squats 3x15\nLunges 3x10\nGlute Bridges 3x12\nCalf Raises 3x15",
        },
        {
          day: "FRIDAY",
          name: "Upper Focus",
          time: "45 min",
          encouragement: "You got this!",
          exercises:
            "Dumbbell Press 3x10\nAssisted Pull-ups 3x8\nDumbbell Curls 3x10\nTricep Dips 3x8",
        },
      ],
    },
    "hiit-cardio": {
      name: "HIIT Cardio",
      description: "High-intensity interval training for fat loss",
      category: "Cardio",
      workouts: [
        {
          day: "MONDAY",
          name: "HIIT Circuit A",
          time: "30 min",
          encouragement: "Burn it up!",
          exercises:
            "Burpees 30s\nMountain Climbers 30s\nJump Squats 30s\nHigh Knees 30s\nRest 60s\n(Repeat 5 rounds)",
        },
        {
          day: "WEDNESDAY",
          name: "HIIT Circuit B",
          time: "30 min",
          encouragement: "Push your limits!",
          exercises:
            "Jump Rope 45s\nBox Jumps 30s\nKettlebell Swings 30s\nBattle Ropes 30s\nRest 60s\n(Repeat 5 rounds)",
        },
        {
          day: "FRIDAY",
          name: "HIIT Circuit C",
          time: "30 min",
          encouragement: "Finish strong!",
          exercises:
            "Sprints 30s\nBurpees 30s\nJumping Lunges 30s\nPlank Jacks 30s\nRest 60s\n(Repeat 5 rounds)",
        },
      ],
    },

    "functional-fitness": {
      name: "Functional Fitness",
      description: "Hyrox, EMOM, AMRAP and functional conditioning",
      category: "Functional",
      workouts: [
        {
          day: "MONDAY",
          name: "Hyrox Simulation",
          time: "60-90 min",
          encouragement: "Pace yourself, keep moving!",
          exercises:
            "Run 1km\nSkiErg 1000m\nRun 1km\nSled Push 50m\nRun 1km\nSled Pull 50m\nRun 1km\nBurpee Broad Jumps 80m\nRun 1km\nRow 1000m\nRun 1km\nFarmers Carry 200m\nRun 1km\nSandbag Lunges 100m\nRun 1km\nWall Balls 100 reps",
        },
        {
          day: "WEDNESDAY",
          name: "EMOM Blast",
          time: "30 min",
          encouragement: "Every minute counts!",
          exercises:
            "EMOM 10 min\n15 Kettlebell Swings\nRest 2 min\nEMOM 10 min\n12 Burpees\nRest 2 min\nEMOM 10 min\n20 Box Jumps",
        },
        {
          day: "FRIDAY",
          name: "AMRAP Crusher",
          time: "20 min",
          encouragement: "Max rounds, minimal rest!",
          exercises:
            "AMRAP 20 min\n5 Pull-ups\n10 Push-ups\n15 Air Squats\n20 Double Unders",
        },
        {
          day: "SATURDAY",
          name: "Murph",
          time: "45-75 min",
          encouragement: "Hero workout - dig deep!",
          exercises:
            "Run 1 mile\n100 Pull-ups\n200 Push-ups\n300 Air Squats\nRun 1 mile\n(Partition reps as needed)",
        },
      ],
    },
  },

  // Get all template categories
  getCategories() {
    const categories = new Set();
    Object.values(this.templates).forEach((t) => categories.add(t.category));
    return Array.from(categories);
  },

  // Get templates by category
  getByCategory(category) {
    return Object.entries(this.templates)
      .filter(([_, t]) => t.category === category)
      .map(([id, t]) => ({ id, ...t }));
  },

  // Apply template to workouts
  applyTemplate(templateId) {
    const template = this.templates[templateId];
    if (!template) {
      console.error("Template not found:", templateId);
      return false;
    }

    // Get existing workouts
    const existingWorkouts = JSON.parse(
      localStorage.getItem("workouts") || "[]"
    );

    // Merge template workouts with existing (avoid duplicates)
    const mergedWorkouts = [...existingWorkouts];

    template.workouts.forEach((newWorkout) => {
      const exists = mergedWorkouts.some(
        (w) => w.day === newWorkout.day && w.name === newWorkout.name
      );

      if (!exists) {
        mergedWorkouts.push(newWorkout);
      }
    });

    // Save to localStorage
    localStorage.setItem("workouts", JSON.stringify(mergedWorkouts));

    if (window.Toast) {
      Toast.success(`Applied template: ${template.name}`);
    }

    return true;
  },

  // Save custom template
  saveCustomTemplate(name, description, category, workouts) {
    const customTemplates = JSON.parse(
      localStorage.getItem("customTemplates") || "{}"
    );
    const id = "custom-" + Date.now();

    customTemplates[id] = {
      name,
      description,
      category,
      workouts,
      custom: true,
    };

    localStorage.setItem("customTemplates", JSON.stringify(customTemplates));

    if (window.Toast) {
      Toast.success("Custom template saved!");
    }

    return id;
  },

  // Get all templates (built-in + custom)
  getAllTemplates() {
    const customTemplates = JSON.parse(
      localStorage.getItem("customTemplates") || "{}"
    );
    return {
      ...this.templates,
      ...customTemplates,
    };
  },
};

window.WorkoutTemplates = WorkoutTemplates;
