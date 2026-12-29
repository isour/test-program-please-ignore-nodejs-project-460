import { playGame, randomInt } from "./game-engine.js";

const MIN_NUMBER = 2;
const MAX_NUMBER = 9;

const generateRound = () => {
  const first = randomInt(MIN_NUMBER, MAX_NUMBER);
  const second = randomInt(MIN_NUMBER, MAX_NUMBER);

  return {
    prompt: `${first} ${second}`,
    answer: String(first * second),
  };
};

export const runCalcMultiply = () => {
  playGame({
    question: "What is the product of the numbers?",
    generateRound,
  });
};
