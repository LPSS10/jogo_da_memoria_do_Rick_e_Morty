const input = document.querySelector('.login__input');
const button = document.querySelector('.login__button');
const form = document.querySelector('.login-form');

const DIFFICULTY_TIMES = {
  easy: 90,
  normal: 60,
  hard: 35,
};

const validateInput = ({ target }) => {
  const playerName = target.value.trim();
  button.disabled = playerName.length < 1;
};

const handleSubmit = (event) => {
  event.preventDefault();

  const playerName = input.value.trim();
  if (playerName.length < 1) return;

  const selectedDifficulty = document.querySelector('input[name="difficulty"]:checked')?.value || 'normal';
  const timeLimit = DIFFICULTY_TIMES[selectedDifficulty] || 60;

  localStorage.setItem('player', playerName);
  localStorage.setItem('difficulty', selectedDifficulty);
  localStorage.setItem('timeLimit', String(timeLimit));

  window.location.href = './pages/game.html';
};

input.addEventListener('input', validateInput);
form.addEventListener('submit', handleSubmit);