const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const { BOARD, isCorrectAnswer, calculateNextScore } = require("./game");

async function runGame() {
  const rl = readline.createInterface({ input, output });
  let score = 0;

  try {
    console.log("Welcome to Jeopardy!");
    for (const clue of BOARD) {
      console.log(`\n${clue.category} for $${clue.value}`);
      console.log(clue.question);
      const response = await rl.question("> ");
      const correct = isCorrectAnswer(response, clue.answer);
      score = calculateNextScore(score, clue.value, correct);
      console.log(correct ? "Correct!" : `Incorrect. Correct answer: ${clue.answer}`);
      console.log(`Score: ${score}`);
    }

    console.log(`\nGame over! Final score: ${score}`);
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  runGame();
}

module.exports = { runGame };
