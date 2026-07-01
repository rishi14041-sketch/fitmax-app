import React from "react";

const chartData = [55, 68, 76, 81, 89, 91, 95];
const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Analytics() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <span className="eyebrow">Insights</span>
        <h2>Growth chart, weekly analysis, and sleep planning.</h2>
        <p className="page-copy">
          Fitmax gives you a visual pulse of your weekly progress, energy score, and recovery routine.
        </p>
      </div>

      <div className="analytics-grid">
        <div className="chart-panel">
          <div className="chart-header">
            <span>Monthly performance</span>
            <strong>+18% growth</strong>
          </div>
          <div className="chart-plot">
            {chartData.map((value, index) => (
              <div key={index} className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: `${value}%` }} />
                <span>{weekLabels[index]}</span>
              </div>
            ))}
          </div>
          <div className="chart-caption">Your weekly health momentum is trending up with stronger consistency.</div>
        </div>

        <div className="panel-stack">
          <div className="metric-card">
            <h3>Weekly review</h3>
            <div className="metric-grid">
              <div>
                <strong>Energy</strong>
                <span>High</span>
              </div>
              <div>
                <strong>Recovery</strong>
                <span>4.6 / 5</span>
              </div>
              <div>
                <strong>Workout focus</strong>
                <span>Strength + mobility</span>
              </div>
            </div>
          </div>

          <div className="sleep-card">
            <div className="sleep-card-header">
              <span>Sleep schedule</span>
              <strong>22:45 - 06:30</strong>
            </div>
            <p>Prioritize restorative sleep with a consistent window and light evening wind-down.</p>
            <div className="sleep-metrics">
              <div>
                <strong>Deep sleep</strong>
                <span>2h 10m</span>
              </div>
              <div>
                <strong>Sleep quality</strong>
                <span>88%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
