// initializers
const lLength = document.getElementById("listLength");
const start = document.getElementById("start");

// guessers
const gNumber = document.getElementById("guessNumber");
const gButton = document.getElementById("guessButton");

// Feedback paragraphs
const range = document.getElementById("range");
const remGue = document.getElementById("remainingGuesses");
const preGue = document.getElementById("previouslyGuessed");
const tip = document.getElementById("tip");

// event listeners
start.addEventListener("click", () => showtime(lLength.value));
gButton.addEventListener("click", () => guess(gNumber.value));

// start function
let goalNumber = 0;
let maximum = 0;
let previousGuesses = [];
let remainingGuesses = 0;
function showtime(val) {
  val = Math.floor(Number(val));
  maximum = val;

  if (val < 1) {
    tip.innerText = `You have entered ${val} \r\n`;
    tip.innerText += `Legal values have to be positive and non-zero \r\n`;
    tip.innerText += `Value rejected.`;

    return null;
  }

  // pick random number
  goalNumber = Math.floor(Math.random() * (val + 1));
  console.log(val + 1);
  console.log("goal number: " + goalNumber);

  // get number of guesses, log2(n)+1
  remainingGuesses = Math.ceil(Math.log2(val) + 1);
  console.log("remaining guesses: " + remainingGuesses);

  remGue.innerText = `Remaining Guesses: ${remainingGuesses}`;

  // reset previous guesses
  preGue.innerText = "Previously guessed:";

  // display range
  range.innerText = `Range: [0, ${val}]`;
  tip.innerText = "";
}

// guessing begins
function guess(val) {
  /*
    Things we need to do here:
    compare the number to the right number
    update remaining guesses
    update "previously guessed"
    */
  // checking remaining guesses
  if (remainingGuesses == 0) {
    tip.innerText = `You are out of guesses. Start over.`;
    return null;
  }

  // comparing
  if (val == goalNumber) {
    tip.innerText = `You have guessed the rigth number!`;
    return null;
  } else if (val > goalNumber) {
    tip.innerText = `You have guessed higher`;
    preGue.innerText += "↓";
  } else if (val < goalNumber) {
    tip.innerText = `You have guessed lower`;
    preGue.innerText += "↑";
  } else {
    tip.innerText = `something has gone terribly wrong`;
  }

  // update remaining guesses
  remainingGuesses--;
  remGue.innerText = `Remaining Guesses: ${remainingGuesses}`;

  preGue.innerText += `${val} `;
}
