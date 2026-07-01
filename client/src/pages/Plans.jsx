import React from "react";

const plans = [
  {
    title: "Starter Sprint",
    description: "A daily checklist for energy, hydration, and lightweight cardio.",
    highlight: "Start strong with the habits that fuel your busy week.",
  },
  {
    title: "Focus Flow",
    description: "A routine built around focused work blocks, recovery, and consistent meals.",
    highlight: "Perfect for founders who need predictable energy.",
  },
  {
    title: "Growth Engine",
    description: "A goal-based plan that shifts from maintenance to progress over 4 weeks.",
    highlight: "Designed to move you toward measurable lifts and lean gains.",
  },
];

export default function Plans() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <span className="eyebrow">Wellness plans</span>
        <h2>Choose the plan that matches your rhythm.</h2>
        <p className="page-copy">
          Fitmax gives you a suite of practical routines for energy, recovery, and performance in a startup lifestyle.
        </p>
      </div>
      <div className="grid-cards">
        {plans.map((plan) => (
          <div key={plan.title} className="feature-card plan-card">
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <p className="plan-highlight">{plan.highlight}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
