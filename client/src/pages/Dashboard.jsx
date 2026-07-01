import React, { useState } from "react";
import { calculateBMI, getBMICategory, calculateCalories, calculateMacros } from "../utils/calculations";

const goals = [
  { label: "Fat Loss", value: "fat_loss" },
  { label: "Maintain", value: "maintain" },
  { label: "Muscle Building", value: "muscle" },
  { label: "Lean Bulk", value: "lean_bulk" },
];

export default function Dashboard() {
  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    gender: "male",
    activity: 1.2,
    goal: "maintain",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const value = e.target.name === "activity" ? Number(e.target.value) : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = () => {
    const bmi = calculateBMI(form.weight, form.height);
    const category = getBMICategory(bmi);
    const calories = calculateCalories(form, form.goal);
    const macros = calculateMacros(calories, Number(form.weight), form.goal);
    setResult({ bmi, category, calories, macros });
  };

  return (
    <div>
      <div className="dashboard-header">
        <h2>Smart goal-based fitness planning</h2>
        <p>See your BMI, weight category, intake targets, and goal-specific macro guidance in one place.</p>
      </div>

      <div className="form-grid">
        <input
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          className="field-input"
        />
        <input
          name="height"
          placeholder="Height (cm)"
          value={form.height}
          onChange={handleChange}
          className="field-input"
        />
        <input
          name="weight"
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={handleChange}
          className="field-input"
        />
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="field-select"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <select
          name="activity"
          value={form.activity}
          onChange={handleChange}
          className="field-select"
        >
          <option value={1.2}>Sedentary</option>
          <option value={1.375}>Lightly active</option>
          <option value={1.55}>Moderately active</option>
          <option value={1.725}>Very active</option>
        </select>
      </div>

      <div className="form-grid">
        <select
          name="goal"
          value={form.goal}
          onChange={handleChange}
          className="field-select"
        >
          {goals.map((goal) => (
            <option key={goal.value} value={goal.value}>
              {goal.label}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleSubmit} className="btn-primary">
        Calculate goals
      </button>

      {result && (
        <div className="result-panel">
          <div className="result-grid">
            <div className="result-card">
              <strong>{result.bmi}</strong>
              <span>BMI</span>
            </div>
            <div className="result-card">
              <strong>{result.category}</strong>
              <span>Body status</span>
            </div>
            <div className="result-card">
              <strong>{result.calories} kcal</strong>
              <span>Daily calories</span>
            </div>
          </div>

          <div className="macro-grid">
            <div className="macro-card">
              <strong>{result.macros.protein}g</strong>
              <span>Protein</span>
            </div>
            <div className="macro-card">
              <strong>{result.macros.carbs}g</strong>
              <span>Carbs</span>
            </div>
            <div className="macro-card">
              <strong>{result.macros.fats}g</strong>
              <span>Fats</span>
            </div>
          </div>

          <p className="result-tip">
            {result.category === "Underweight" && "Your BMI indicates underweight. Focus on quality calories and lean mass gains."}
            {result.category === "Normal" && "You are in a healthy range. Maintain your routine and focus on consistency."}
            {result.category === "Overweight" && "Your BMI indicates overweight. Prioritize fat loss with a balanced calorie deficit and strength training."}
          </p>
        </div>
      )}
    </div>
  );
}
