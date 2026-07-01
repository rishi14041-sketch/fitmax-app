import React, { useState } from "react";
import { calculateBMI, calculateCalories } from "../utils/calculations";

export default function Dashboard() {
  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    gender: "male",
    activity: 1.2,
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const value = e.target.name === "activity" ? Number(e.target.value) : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = () => {
    const bmi = calculateBMI(form.weight, form.height);
    const calories = calculateCalories(form);
    setResult({ bmi, calories });
  };

  return (
    <div className="mt-4 space-y-3 max-w-md">
      <input
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
        className="w-full rounded border border-gray-700 bg-black p-2 text-white"
      />
      <input
        name="height"
        placeholder="Height (cm)"
        value={form.height}
        onChange={handleChange}
        className="w-full rounded border border-gray-700 bg-black p-2 text-white"
      />
// This file is now unused. Please use Dashboard.jsx instead.
    </div>
  );
}
