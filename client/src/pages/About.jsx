import React from "react";

export default function About() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <span className="eyebrow">About FITMAX</span>
        <h2>The all-in-one health hub for founders and fast movers.</h2>
        <p className="page-copy">
          Fitmax blends intuitive design with practical goal tracking so you can improve performance, recovery, and daily energy.
        </p>
      </div>
      <div className="feature-grid">
        <div className="feature-card">
          <h3>Trusted metrics</h3>
          <p>See BMI, calorie and macro targets, and goal-based guidance without complexity.</p>
        </div>
        <div className="feature-card">
          <h3>Action plans</h3>
          <p>Workout, nutrition, sleep and analytics pages give you a full health roadmap.</p>
        </div>
        <div className="feature-card">
          <h3>Fast decisions</h3>
          <p>Hit your weekly targets, not just numbers on a table.</p>
        </div>
      </div>
    </section>
  );
}
