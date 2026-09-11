const BOARD = [
  { category: "History", value: 100, question: "Who was the first President of the United States?", answer: "george washington" },
  { category: "Science", value: 100, question: "What planet is known as the Red Planet?", answer: "mars" },
  { category: "Literature", value: 100, question: "Who wrote 'Romeo and Juliet'?", answer: "william shakespeare" }
];

function normalizeAnswer(input) {
  return (input || "").trim().toLowerCase();
}

function isCorrectAnswer(userAnswer, correctAnswer) {
  return normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer);
}

function calculateNextScore(currentScore, clueValue, wasCorrect) {
  return wasCorrect ? currentScore + clueValue : currentScore - clueValue;
}

module.exports = {
  BOARD,
  normalizeAnswer,
  isCorrectAnswer,
  calculateNextScore
};
