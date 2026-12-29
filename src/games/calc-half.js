import { playGame, randomInt } from "./game-engine.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 50;

const generateRound = () => {
  const number = randomInt(MIN_NUMBER, MAX_NUMBER) * 2;

  return {
    prompt: String(number),
    answer: String(number / 2),
  };
};

export const runCalcHalf = () => {
  playGame({
    question: "What is the half of the number?",
    generateRound,
  });
};
