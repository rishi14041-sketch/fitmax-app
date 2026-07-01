export const calculateBMI = (weight, height) => {
  const weightNum = Number(weight);
  const heightNum = Number(height);
  const h = heightNum / 100;
  if (!weightNum || !heightNum) return 0;
  return Number((weightNum / (h * h)).toFixed(2));
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obesity";
};

export const calculateCalories = ({ weight, height, age, gender, activity }, goal = "maintain") => {
  const weightNum = Number(weight);
  const heightNum = Number(height);
  const ageNum = Number(age);
  let bmr;

  if (gender === "male") {
    bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
  } else {
    bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
  }

  const maintenance = bmr * activity;
  if (goal === "fat_loss") return Math.round(maintenance * 0.84);
  if (goal === "muscle") return Math.round(maintenance * 1.1);
  if (goal === "lean_bulk") return Math.round(maintenance * 1.18);
  return Math.round(maintenance);
};

export const calculateMacros = (calories, weight, goal = "maintain") => {
  const proteinPerKg = goal === "fat_loss" ? 2.3 : goal === "muscle" ? 2.2 : 2.0;
  const protein = Math.round(weight * proteinPerKg);
  const fats = Math.round((calories * 0.25) / 9);
  const carbs = Math.round((calories - protein * 4 - fats * 9) / 4);
  return {
    protein,
    carbs: Math.max(carbs, 0),
    fats,
  };
};
