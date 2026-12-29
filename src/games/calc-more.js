import { playGame, generateNumbers } from "./game-engine.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 99;

const YES = "yes";
const NO = "no";

const generateRound = () => {
  const [first, second] = generateNumbers(MIN_NUMBER, MAX_NUMBER, true);

  return {
    prompt: `${first} ${second}`,
    answer: first > second ? YES : NO,
  };
};

export const runCalcMore = () => {
  playGame({
    question: 'Answer "yes" if the first number is greater than the second, otherwise answer "no".',
    generateRound,
  });
};
