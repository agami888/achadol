
document.getElementById('generate-btn').addEventListener('click', generateFiveGames);

function generateFiveGames() {
  const resultsContainer = document.getElementById('results');
  resultsContainer.innerHTML = ''; // Clear previous results

  for (let i = 0; i < 5; i++) {
    const numbers = generateLottoNumbers();
    const row = document.createElement('div');
    row.classList.add('game-row');

    numbers.forEach(num => {
      const ball = document.createElement('div');
      ball.classList.add('ball');
      ball.textContent = num;
      ball.classList.add(getBallColorClass(num));
      row.appendChild(ball);
    });

    resultsContainer.appendChild(row);
  }
}

function generateLottoNumbers() {
  const numbers = new Set();
  while (numbers.size < 6) {
    const num = Math.floor(Math.random() * 45) + 1;
    numbers.add(num);
  }
  return Array.from(numbers).sort((a, b) => a - b);
}

function getBallColorClass(num) {
  if (num <= 10) return 'ball-1-10';
  if (num <= 20) return 'ball-11-20';
  if (num <= 30) return 'ball-21-30';
  if (num <= 40) return 'ball-31-40';
  return 'ball-41-45';
}
