import { playGame, generateNumbers } from "./game-engine.js";

const MIN_SIDE = 1;
const MAX_SIDE = 10;

const generateRound = () => {
  const [width, height] = generateNumbers(MIN_SIDE, MAX_SIDE);

  return {
    prompt: `${width} ${height}`,
    answer: String(2 * (width + height)),
  };
};

export const runCalcPerimeter = () => {
  playGame({
    question: "What is the perimeter of the rectangle?",
    generateRound,
  });
};
