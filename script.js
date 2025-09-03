function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  let bmiValue = document.getElementById("bmi-value");
  let bmiStatus = document.getElementById("bmi-status");

  if (isNaN(weight) || isNaN(height) || height <= 0) {
    bmiValue.textContent = "--";
    bmiStatus.textContent = "Please enter valid values!";
    return;
  }

  // Convert height to meters
  let heightInMeters = height / 100;
  let bmi = weight / (heightInMeters * heightInMeters);
  bmi = bmi.toFixed(1);

  // Show BMI value
  bmiValue.textContent = bmi;

  // Determine status
  if (bmi < 18) {
    bmiStatus.textContent = "Underweight BMI";
    bmiStatus.style.color = "orange";
  } else if (bmi >= 18 && bmi < 25) {
    bmiStatus.textContent = "Normal BMI";
    bmiStatus.style.color = "green";
  } else if (bmi >= 25 && bmi < 30) {
    bmiStatus.textContent = "Overweight BMI";
    bmiStatus.style.color = "red";
  } else {
    bmiStatus.textContent = "Obese BMI";
    bmiStatus.style.color = "darkred";
  }
}
