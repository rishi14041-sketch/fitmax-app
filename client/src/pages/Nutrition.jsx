import React from "react";

const mealPlans = [
  {
    title: "Lean Bulk",
    details: [
      "Breakfast: Oats, egg whites, berries",
      "Lunch: Grilled chicken, quinoa, greens",
      "Snack: Greek yogurt, almonds",
      "Dinner: Salmon, sweet potato, broccoli",
    ],
  },
  {
    title: "Fat Loss",
    details: [
      "Breakfast: Veggie omelet, avocado",
      "Lunch: Turkey salad, fresh veggies",
      "Snack: Cottage cheese, cucumber",
      "Dinner: Grilled fish, leafy greens",
    ],
  },
  {
    title: "Maintain",
    details: [
      "Breakfast: Smoothie bowl",
      "Lunch: Chicken wrap with salad",
      "Snack: Hummus and veggies",
      "Dinner: Brown rice bowl with tofu",
    ],
  },
];

export default function Nutrition() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <span className="eyebrow">Nutrition</span>
        <h2>Healthy eating plans that support your goals.</h2>
        <p className="page-copy">
          Use these sample meal plans to stay on target while fueling recovery and energy. Each plan is built around lean macros and smart portion habits.
        </p>
      </div>

      <div className="grid-cards">
        {mealPlans.map((plan) => (
          <article key={plan.title} className="feature-card">
            <h3>{plan.title}</h3>
            <ul>
              {plan.details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="callout-card">
        <h3>Macro balance matters more than perfection.</h3>
        <p>
          Pick the strategy that matches your current focus, then adjust as you progress. Quality protein, measured carbs, and controlled fats will keep your energy stable.
        </p>
      </div>
    </section>
  );
}
