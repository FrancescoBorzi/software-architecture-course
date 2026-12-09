// Usage in a lesson:
//   <div id="quiz"></div>
//   <script src="../assets/quiz.js"></script>
//   <script>renderQuiz('quiz', [{ q, options: [..], correct: idx, explain }, ...]);</script>

function renderQuiz(containerId, questions) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let answered = 0;
  let score = 0;

  const scoreEl = document.createElement('p');
  scoreEl.className = 'quiz-score';

  questions.forEach((question, qi) => {
    const box = document.createElement('div');
    box.className = 'quiz-question';

    const qText = document.createElement('p');
    qText.className = 'q-text';
    qText.textContent = (qi + 1) + '. ' + question.q;
    box.appendChild(qText);

    const opts = document.createElement('div');
    opts.className = 'quiz-options';

    question.options.forEach((option, oi) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = option;
      btn.addEventListener('click', () => {
        opts.querySelectorAll('button').forEach((b, bi) => {
          b.disabled = true;
          if (bi === question.correct) b.classList.add('correct');
        });
        if (oi !== question.correct) btn.classList.add('incorrect');
        else score++;

        const explain = document.createElement('p');
        explain.className = 'quiz-explain';
        explain.textContent = (oi === question.correct ? 'Correct. ' : 'Not quite. ') + question.explain;
        box.appendChild(explain);

        answered++;
        if (answered === questions.length) {
          scoreEl.textContent = 'Score: ' + score + ' / ' + questions.length +
            (score === questions.length
              ? '. Fluent. Come back tomorrow and retake it cold.'
              : '. Do not go on yet: reread the parts you missed, then take it again.');
          container.appendChild(scoreEl);
        }
      });
      opts.appendChild(btn);
    });

    box.appendChild(opts);
    container.appendChild(box);
  });
}
