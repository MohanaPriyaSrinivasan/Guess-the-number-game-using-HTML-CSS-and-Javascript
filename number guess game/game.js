let randomNumber = Math.floor(Math.random() * 100) + 1;
let lives = 10;

function checkGuess() {
  const guessInput = document.getElementById("guessInput");
  const guess = parseInt(guessInput.value);
  const message = document.getElementById("message");
  const livesDisplay = document.getElementById("lives");

  if (isNaN(guess)) {
    message.textContent = "⚠️ Please enter a valid number!";
    return;
  }

  if (guess === randomNumber) {
    window.location.href = "win.html";
    return;
  }

  lives--;

  if (lives === 0) {
    window.location.href = "lose.html";
    return;
  }

  if (guess > randomNumber) {
    message.textContent = "🙃 Oooohhhh... It's too high! Lower your guess.";
  } else {
    message.textContent = "😅 Oooohhhh... It's too low! Raise your guess.";
  }

  livesDisplay.textContent = "Lives: " + lives;
  guessInput.value = ""; 
}

document.addEventListener('DOMContentLoaded', () => {
  const MIN = 1;
  const MAX = 100;
  let randomNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  let lives = 10;

  const input = document.getElementById('guessInput');
  const message = document.getElementById('message');
  const livesEl = document.getElementById('lives');


  input.focus();

  
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleGuess();
    }
  });

  function handleGuess() {
    const guess = parseInt(input.value);

    if (isNaN(guess)) {
      message.textContent = '⚠️ Please enter a number!';
    } else if (guess < MIN || guess > MAX) {
      message.textContent = `⚠️ Enter a number between ${MIN} and ${MAX}.`;
    } else if (guess === randomNumber) {
      window.location.href = 'win.html';
      return;
    } else {
      lives--;
      if (lives <= 0) {
        window.location.href = 'lose.html';
        return;
      }
      message.textContent = guess > randomNumber 
        ? "🙃 Oooohhhh... It's too high! Lower your guess."
        : "😅 Oooohhhh... It's too low! Raise your guess.";
    }

    livesEl.textContent = `Lives: ${lives}`;
    input.value = '';
    input.focus();
  }
});
