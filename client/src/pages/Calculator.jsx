import React from "react";
import Dashboard from "./Dashboard.jsx";

export default function Calculator() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <div>
          <span className="eyebrow">Calculator</span>
          <h2>Compute your BMI and daily calorie target.</h2>
          <p className="page-copy">
            Enter your profile details and get a quick snapshot of your body composition and energy needs.
          </p>
        </div>
      </div>
      <div className="dashboard-card">
        <Dashboard />
      </div>
    </section>
  );
}
