// Берем перемешанные вопросы из памяти (которые сохранил trainer.js)
const questions = JSON.parse(sessionStorage.getItem('emo-shuffled-questions') || '[]');

document.addEventListener('DOMContentLoaded', () => {
  const answers = JSON.parse(sessionStorage.getItem('emo-answers') || '[]');
  const tbody = document.querySelector('.answers__body');
  
  // Если вдруг таблицы нет, мы её создадим программно (защита от ошибки)
  if (!tbody) {
    console.error('Не найден .answers__body в HTML!');
    return;
  }

  tbody.innerHTML = '';

  questions.forEach((q, i) => {
    const userAnswer = answers[i] || '—';
    const isCorrect = userAnswer.toUpperCase() === q.word.toUpperCase();

    const tr = document.createElement('tr');
    tr.className = 'answers__row';
    
    tr.innerHTML = `
      <td class="answers__cell">${i + 1}</td>
      <td class="answers__cell"><img class="answers__img" src="${q.image}" alt=""></td>
      <td class="answers__cell">${q.word}</td>
      <td class="answers__cell">${userAnswer}</td>
      <td class="answers__cell">
        ${isCorrect 
          ? '<span class="answers__icon answers__icon--correct" style="color: green; font-size: 20px;">✔</span>' 
          : '<span class="answers__icon answers__icon--wrong" style="color: red; font-size: 20px;">✖</span>'}
      </td>
    `;
    tbody.append(tr);
  });

  // Кнопка-крестик для перезапуска
         const closeBtn = document.querySelector('.answers__close');
  if (closeBtn) {
    closeBtn.onclick = () => {
      sessionStorage.removeItem('emo-answers');
      sessionStorage.removeItem('emo-shuffled-questions'); // Очищаем порядок, чтобы перемешать заново
      window.location.href = 'question.html';
    };
  }
  });