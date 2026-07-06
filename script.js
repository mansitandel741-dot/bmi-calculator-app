const bmiForm = document.getElementById('bmi-form');
const resultCard = document.getElementById('result');
const resetBtn = document.getElementById('reset-btn');

const classification = (bmi) => {
  if (bmi < 16) return 'Severe Thinness';
  if (bmi < 17) return 'Moderate Thinness';
  if (bmi < 18.5) return 'Mild Thinness';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  if (bmi < 35) return 'Obese Class I';
  if (bmi < 40) return 'Obese Class II';
  return 'Obese Class III';
};

const showResult = (bmi, category) => {
  resultCard.classList.remove('hidden');
  resultCard.innerHTML = `
    <h2>Your BMI is ${bmi.toFixed(2)}</h2>
    <p><strong>Category:</strong> ${category}</p>
    <p>Height: ${document.getElementById('height').value} cm</p>
    <p>Weight: ${document.getElementById('weight').value} kg</p>
    <p>Age: ${document.getElementById('age').value} years</p>
    <p>Gender: ${document.getElementById('gender').value}</p>
    <p>Use this result to better understand your weight category and talk to a health professional for personalized guidance.</p>
  `;
};

bmiForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const heightCm = parseFloat(document.getElementById('height').value);
  const weightKg = parseFloat(document.getElementById('weight').value);

  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    resultCard.classList.remove('hidden');
    resultCard.innerHTML = '<p>Please enter valid height and weight values.</p>';
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const category = classification(bmi);

  showResult(bmi, category);
});

resetBtn.addEventListener('click', () => {
  bmiForm.reset();
  resultCard.classList.add('hidden');
  resultCard.innerHTML = '';
});
