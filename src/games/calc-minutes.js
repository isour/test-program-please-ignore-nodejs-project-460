import { playGame, randomInt } from "./game-engine.js";

const MINUTES_IN_HOUR = 60;
const MIN_HOUR = 1;
const MAX_HOUR = 12;
const MIN_MINUTE = 0;
const MAX_MINUTE = 59;

const generateRound = () => {
  const hours = randomInt(MIN_HOUR, MAX_HOUR);
  const minutes = randomInt(MIN_MINUTE, MAX_MINUTE);

  return {
    prompt: `${hours} h ${minutes} min`,
    answer: String(hours * MINUTES_IN_HOUR + minutes),
  };
};

export const runCalcMinutes = () => {
  playGame({
    question: "How many minutes is it?",
    generateRound,
  });
};
