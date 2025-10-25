const startBtn = document.getElementById("start-btn");
const textDisplay = document.getElementById("text-display");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const results = document.getElementById("results");
const msg = document.getElementById('teamSelection');

let words = [];
let currentWordIndex = 0;
let timer;
let timeLeft = 100;
let fullText = "";
let typedHistory = "";
let startTime = null;

// Start game
function startGame() {
  input.disabled = false;
  input.value = "";
  input.focus();
  results.innerHTML = "";
  // timeLeft = 60;
  timeDisplay.textContent = timeLeft;
  currentWordIndex = 0;
  typedHistory = "";
  startTime = new Date().getTime();
  msg.classList.remove('hidden');
  
  // fetch("/get_text")
  //   .then((res) => res.json())
  //   .then((text) => {
  //     fullText = typeof text === "string" ? text : text.text || "";
  //     words = fullText.split(" ");
  //     displayWords();

  //     clearInterval(timer);
  //     timer = setInterval(() => {
  //       timeLeft--;
  //       timeDisplay.textContent = timeLeft;
  //       if (timeLeft <= 0) endGame();
  //     }, 1000);
  //   })
  //   .catch(() => {
  //     // Fallback text if backend unavailable
  //     fullText = "This is a sample typing test for accuracy calculation.";
  //     words = fullText.split(" ");
  //     displayWords();
  //     clearInterval(timer);
  //     timer = setInterval(() => {
  //       timeLeft--;
  //       timeDisplay.textContent = timeLeft;
  //       if (timeLeft <= 0) endGame();
  //     }, 1000);
  //   });
}

function selectmode(arg) {
    fetch('http://127.0.0.1:5000/select_mode', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ team_id: arg })
    })
    .then(async response => {
        const text = await response.text();
        try {
            const data = JSON.parse(text);
            if (!response.ok) throw new Error(data.message || "Server error");
            console.log('Flask says:', data);
            // alert(data.message);
            msg.classList.add('hidden');
            console.log(data.value)
             fullText = typeof data.value === "string" ? data.value : text.text || "";
             words = fullText.split(" ");
             displayWords();
             clearInterval(timer);
             timer = setInterval(() => {
                timeLeft--;
                timeDisplay.textContent = timeLeft;
                if (timeLeft <= 0) endGame();
              }, 1000);
            
        } catch {
            console.error('Invalid JSON:', text);
            alert('Unexpected response from server.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Request failed. Check Flask console.');
    });
}


function displayWords() {
  textDisplay.innerHTML = words
    .map((word, index) => {
      let color = "";
      if (index < currentWordIndex) color = "green";
      else if (index === currentWordIndex) color = "gray";
      return `<span class="word ${color}">${word}</span>`;
    })
    .join(" ");
}

input.addEventListener("input", () => {
  const typedWord = input.value.trim();
  const currentWord = words[currentWordIndex];
  const wordElements = document.querySelectorAll(".word");

  if (!currentWord) return;

  let coloredWord = "";
  for (let i = 0; i < currentWord.length; i++) {
    if (i < typedWord.length) {
      if (typedWord[i] === currentWord[i]) {
        coloredWord += `<span style="color:green">${currentWord[i]}</span>`;
      } else {
        coloredWord += `<span style="color:red">${currentWord[i]}</span>`;
      }
    } else {
      coloredWord += `<span>${currentWord[i]}</span>`;
    }
  }
  wordElements[currentWordIndex].innerHTML = coloredWord;

  // Move to next word when space is pressed
  if (input.value.endsWith(" ")) {
    typedHistory += typedWord + " ";

    if (typedWord === currentWord) {
      wordElements[currentWordIndex].className = "word green";
    } else {
      wordElements[currentWordIndex].className = "word red";
    }

    currentWordIndex++;
    input.value = "";
    displayWords();

    if (currentWordIndex >= words.length) {
      endGame();
    }
  }
});

function endGame() {
  clearInterval(timer);
  input.disabled = true;

  typedHistory += input.value.trim();

  const endTime = new Date().getTime();
  const totalTime = (endTime - startTime) / 1000 / 60; // in minutes

  const givenWords = fullText.trim().split(/\s+/);
  const typedWords = typedHistory.trim().split(/\s+/);

  let correctWords = 0;
  for (let i = 0; i < givenWords.length; i++) {
    if (typedWords[i] === givenWords[i]) {
      correctWords++;
    }
  }

  const accuracy = ((correctWords / typedWords.length) * 100).toFixed(2);
  const wpm = Math.round(typedWords.length / totalTime);
  const keystrokes = typedHistory.length;

  results.innerHTML = `
    <div class="result-box">
      <p><b>Typing Speed:</b> ${wpm} WPM</p>
      <p><b>Accuracy:</b> ${accuracy}%</p>
      <p><b>Keystrokes:</b> ${keystrokes}</p>
    </div>
  `;
}

// Start button listener
startBtn.addEventListener("click", startGame);
