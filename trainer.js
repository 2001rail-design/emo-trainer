// Исходный массив вопросов
const baseQuestions = [
  { word: 'ЗЕЛЕНЬ', image: 'assets/greens.png' },
  { word: 'АШАН', image: 'assets/ashan.png' },
  { word: 'ТЮМЕНЬ', image: 'assets/tyumen.png' },
  { word: 'ТРАКТОР', image: 'assets/tractor.png' },
  { word: 'КАТОК', image: 'assets/rink.png' }
];

// Функция для перемешивания (алгоритм Фишера-Йетса)
function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Проверяем, есть ли уже перемешанные вопросы в памяти. Если нет - перемешиваем и сохраняем.
let questions = JSON.parse(sessionStorage.getItem('emo-shuffled-questions') || 'null');
if (!questions) {
  questions = shuffleArray(baseQuestions);
  sessionStorage.setItem('emo-shuffled-questions', JSON.stringify(questions));
}

let currentIndex = 0;
let answers = JSON.parse(sessionStorage.getItem('emo-answers') || '[]');

function renderNav() {
  const nav = document.querySelector('.trainer__nav');
  if (!nav) return; // Защита от ошибок
  nav.innerHTML = '';
  
  questions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'nav__btn';
    if (i === currentIndex) btn.classList.add('nav__btn--active');
    if (answers[i]) btn.classList.add('nav__btn--answered');
    btn.textContent = i + 1;
    btn.onclick = () => { currentIndex = i; render(); };
    nav.append(btn);
  });

  const resBtn = document.createElement('button');
  resBtn.className = 'nav__btn nav__btn--results';
  resBtn.textContent = '6';
  resBtn.onclick = () => { window.location.href = 'answers.html'; };
  nav.append(resBtn);
}

function render() {
  const q = questions[currentIndex];
  const imageEl = document.querySelector('.question__image');
  const hintEl = document.querySelector('.question__hint-text');
  const input = document.querySelector('.question__input');
  
  if (imageEl) imageEl.src = q.image;
  if (hintEl) hintEl.textContent = q.word;
  if (input) {
    input.value = answers[currentIndex] || '';
    input.classList.remove('question__input--correct', 'question__input--wrong');
  }
  
  renderNav();
}

function checkAnswer() {
  const input = document.querySelector('.question__input');
  if (!input) return;
  
  const userAnswer = input.value.trim().toUpperCase();
  const correctAnswer = questions[currentIndex].word.toUpperCase();

  answers[currentIndex] = userAnswer;
  sessionStorage.setItem('emo-answers', JSON.stringify(answers));

  if (userAnswer === correctAnswer) {
    input.classList.add('question__input--correct');
    input.classList.remove('question__input--wrong');
  } else {
    input.classList.add('question__input--wrong');
    input.classList.remove('question__input--correct');
  }
  
  renderNav();

  // Сразу переходим на следующий вопрос
  setTimeout(() => {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      render();
    } else {
      window.location.href = 'answers.html';
    }
  }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
  const checkBtn = document.querySelector('.question__check');
  const inputEl = document.querySelector('.question__input');
  const closeBtn = document.querySelector('.trainer__close');

  if (checkBtn) checkBtn.onclick = checkAnswer;
  
  if (inputEl) {
    inputEl.onkeypress = (e) => {
      if (e.key === 'Enter') checkAnswer();
    };
  }

     if (closeBtn) {
    closeBtn.onclick = () => {
      // 1. Очищаем ответы
      sessionStorage.removeItem('emo-answers');
      // 2. Очищаем перемешанный порядок вопросов
      sessionStorage.removeItem('emo-shuffled-questions');
      // 3. Перезагружаем страницу (вопросы перемешаются заново)
      window.location.reload(); 
    };
  }

  render();
});