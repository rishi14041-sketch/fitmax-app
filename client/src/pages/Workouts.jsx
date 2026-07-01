import React from "react";

const workouts = [
  {
    title: "Full-body strength",
    description: "Build muscle and stability with compound lifts and balanced power sets.",
    items: ["Squats", "Push-ups", "Deadlifts", "Pull-ups"],
  },
  {
    title: "Fat burner",
    description: "High-intensity circuits to increase heart rate and burn calories safely.",
    items: ["Circuit sprints", "Kettlebell swings", "Burpees", "Jump rope"],
  },
  {
    title: "Recovery flow",
    description: "Mobility and low-impact work to support active recovery and reduce soreness.",
    items: ["Yoga flow", "Foam rolling", "Light cycling", "Stretch circuits"],
  },
];

export default function Workouts() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <span className="eyebrow">Workouts</span>
        <h2>Goal-specific training for focus and results.</h2>
        <p className="page-copy">
          Choose a workout focus, then commit to consistency. These plans are tailored to help you move smarter and recover stronger.
        </p>
      </div>

      <div className="feature-grid">
        {workouts.map((plan) => (
          <article key={plan.title} className="feature-card">
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="callout-card">
        <h3>Progress is built on consistency.</h3>
        <p>
          Follow one training style for at least two weeks and watch how your strength, energy, and focus improve together.
        </p>
      </div>
    </section>
  );
}
