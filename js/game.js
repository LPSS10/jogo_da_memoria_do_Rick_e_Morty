const ALL_CHARACTERS = [
  'beth',
  'jerry',
  'jessica',
  'morty',
  'pessoa-passaro',
  'pickle-rick',
  'rick',
  'summer',
  'meeseeks',
  'scroopy',
];

const PAIRS_BY_STAGE = {
  '1': 6,
  '2': 8,
  '3': 10,
};

const grid = document.querySelector('.grid');
const spanPlayer = document.querySelector('.player');
const spanStageInfo = document.querySelector('.stage-info');
const spanTimer = document.querySelector('.timer');
const restartBtn = document.querySelector('.restart-btn');

const overlay = document.querySelector('.overlay');
const modalTitle = document.querySelector('.modal__title');
const modalMessage = document.querySelector('.modal__message');
const modalPrimaryBtn = document.querySelector('.modal__btn--primary');

const currentStage = document.body.dataset.stage || '1';
const nextPage = document.body.dataset.nextPage || '';

const playerName = (localStorage.getItem('player') || 'Jogador').trim() || 'Jogador';
const difficulty = localStorage.getItem('difficulty') || 'normal';
const timeLimit = Number(localStorage.getItem('timeLimit')) || 60;

const DIFFICULTY_LABELS = {
  easy: 'Fácil',
  normal: 'Normal',
  hard: 'Difícil',
};

let firstCard = null;
let secondCard = null;
let isBoardLocked = false;
let stageCharacters = [];

let timeLeft = timeLimit;
let timerInterval = null;

const formatTime = (seconds) => String(Math.max(0, seconds)).padStart(2, '0');

const stopTimer = () => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
};

const handleTimeOut = () => {
  stopTimer();
  isBoardLocked = true;
  localStorage.setItem('lastStage', currentStage);
  window.location.href = './gameover.html';
};

const startTimer = () => {
  stopTimer();
  timeLeft = timeLimit;
  spanTimer.textContent = formatTime(timeLeft);

  timerInterval = setInterval(() => {
    timeLeft -= 1;
    spanTimer.textContent = formatTime(timeLeft);

    if (timeLeft <= 0) {
      handleTimeOut();
    }
  }, 1000);
};

const openStageCompleteModal = (title, message, buttonLabel) => {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalPrimaryBtn.textContent = buttonLabel;
  overlay.classList.remove('hidden');
};

const closeModal = () => {
  overlay.classList.add('hidden');
};

const createElement = (tag, className) => {
  const element = document.createElement(tag);
  element.className = className;
  return element;
};

const checkEndGame = () => {
  const disabledCards = document.querySelectorAll('.disabled-card');
  const totalCards = stageCharacters.length * 2;

  if (disabledCards.length !== totalCards) return;

  stopTimer();
  isBoardLocked = true;
  const elapsedTime = timeLimit - timeLeft;

  if (nextPage) {
    openStageCompleteModal(
      `Fase ${currentStage} concluída!`,
      `Mandou bem, ${playerName}! Você completou em ${elapsedTime}s (restaram ${timeLeft}s).`,
      'Ir para a próxima fase'
    );
  } else {
    openStageCompleteModal(
      'Parabéns, você zerou o jogo!',
      `${playerName}, você venceu todas as fases! Tempo final: ${elapsedTime}s.`,
      'Voltar ao início'
    );
  }
};

const checkCards = () => {
  const firstCharacter = firstCard.getAttribute('data-character');
  const secondCharacter = secondCard.getAttribute('data-character');

  if (firstCharacter === secondCharacter) {
    firstCard.classList.add('disabled-card');
    secondCard.classList.add('disabled-card');

    firstCard = null;
    secondCard = null;
    isBoardLocked = false;

    checkEndGame();
  } else {
    setTimeout(() => {
      if (firstCard) firstCard.classList.remove('reveal-card');
      if (secondCard) secondCard.classList.remove('reveal-card');

      firstCard = null;
      secondCard = null;
      isBoardLocked = false;
    }, 700);
  }
};

const revealCard = ({ target }) => {
  if (isBoardLocked) return;

  const card = target.closest('.card');
  if (!card) return;
  if (card.classList.contains('reveal-card') || card.classList.contains('disabled-card')) return;

  card.classList.add('reveal-card');

  if (!firstCard) {
    firstCard = card;
  } else if (!secondCard && card !== firstCard) {
    secondCard = card;
    isBoardLocked = true;
    checkCards();
  }
};

const createCard = (character) => {
  const card = createElement('div', 'card');
  const front = createElement('div', 'face front');
  const back = createElement('div', 'face back');

  front.style.backgroundImage = `url('../images/${character}.png')`;
  card.setAttribute('data-character', character);

  card.appendChild(front);
  card.appendChild(back);
  card.addEventListener('click', revealCard);

  return card;
};

const loadGame = () => {
  grid.innerHTML = '';
  firstCard = null;
  secondCard = null;
  isBoardLocked = false;

  const pairsCount = PAIRS_BY_STAGE[currentStage] || ALL_CHARACTERS.length;
  stageCharacters = ALL_CHARACTERS.slice(0, pairsCount);

  const duplicateCharacters = [...stageCharacters, ...stageCharacters];
  const shuffledArray = duplicateCharacters.sort(() => Math.random() - 0.5);

  shuffledArray.forEach((character) => {
    const card = createCard(character);
    grid.appendChild(card);
  });

  startTimer();
};

const restartStage = () => {
  closeModal();
  loadGame();
};

spanPlayer.textContent = playerName;
spanStageInfo.textContent = `Fase ${currentStage} • Dificuldade: ${DIFFICULTY_LABELS[difficulty] || 'Normal'}`;

modalPrimaryBtn.addEventListener('click', () => {
  if (nextPage) {
    window.location.href = `./${nextPage}`;
  } else {
    window.location.href = '../index.html';
  }
});

restartBtn.addEventListener('click', restartStage);

window.addEventListener('DOMContentLoaded', loadGame);

const BG_MUSIC_PATH = '../audio/theme.mp3'; // ajuste para o seu arquivo de áudio
const soundBtn = document.querySelector('.sound-btn');

const bgMusic = new Audio(BG_MUSIC_PATH);
bgMusic.loop = true;
bgMusic.volume = 0.25;

let isMuted = localStorage.getItem('soundMuted') === 'true';
let hasUnlockedAudio = false;

const updateSoundButton = () => {
  if (!soundBtn) return;
  soundBtn.textContent = isMuted ? 'Som: Mudo' : 'Som: Ligado';
  soundBtn.setAttribute('aria-pressed', String(isMuted));
  soundBtn.classList.toggle('muted', isMuted);
};

const playBackgroundMusic = async () => {
  if (isMuted) return;

  try {
    await bgMusic.play();
    hasUnlockedAudio = true;
  } catch (error) {
    // Autoplay bloqueado até a primeira interação do usuário
    hasUnlockedAudio = false;
  }
};

const pauseBackgroundMusic = () => {
  bgMusic.pause();
};

const toggleSound = async () => {
  isMuted = !isMuted;
  localStorage.setItem('soundMuted', String(isMuted));
  updateSoundButton();

  if (isMuted) {
    pauseBackgroundMusic();
  } else {
    await playBackgroundMusic();
  }
};

// Desbloqueia o áudio no primeiro clique caso o autoplay tenha sido bloqueado
document.addEventListener(
  'click',
  () => {
    if (!hasUnlockedAudio && !isMuted) {
      playBackgroundMusic();
    }
  },
  { once: true }
);

if (soundBtn) {
  soundBtn.addEventListener('click', toggleSound);
}

updateSoundButton();