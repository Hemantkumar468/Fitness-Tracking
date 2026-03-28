import events from "events";

class FitnessTracker extends events.EventEmitter {
  constructor() {
    super();
    this.progress = 0;
    this.goal = 1000;
  }

  addExercise(exercise) {
    // 1. Update the progress by adding the caloriesBurned from the exercise object
    this.progress += exercise.caloriesBurned;

    // 2. Check if progress has met or exceeded the goal
    if (this.progress >= this.goal) {
      // 3. Emit the 'goalReached' event
      this.emit('goalReached');
    }
  }
}

const Solution = () => {
  const tracker = new FitnessTracker();

  // 4. Set up a listener for the 'goalReached' event
  tracker.on('goalReached', () => {
    console.log("Congratulations! You have reached your fitness goal!");
  });

  // simulate adding exercise
  tracker.addExercise({ name: "Running", caloriesBurned: 500 });
  tracker.addExercise({ name: "Weightlifting", caloriesBurned: 600 });
};

Solution();

export { FitnessTracker, Solution };