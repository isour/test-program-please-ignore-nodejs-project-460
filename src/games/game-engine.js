import readlineSync from "readline-sync";

const QUESTIONS_TO_WIN = 3;

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getName = () => {
  console.log("Welcome to the Calculation Trainer!");

  const name = readlineSync.question("May I have your name? ");
  console.log(`Hello, ${name}!`);

  return name;
};

const generateNumbers = (min, max, excludeEqual = false) => {
  const first = randomInt(min, max);
  let second = randomInt(min, max);

  if (excludeEqual) {
    while (second === first) {
      second = randomInt(min, max);
    }
  }

  return [first, second];
};

export const playGame = (game) => {
  const name = getName();

  console.log(game.question);

  let correctAnswers = 0;

  while (correctAnswers < QUESTIONS_TO_WIN) {
    const { prompt, answer } = game.generateRound();
    const userAnswer = readlineSync.question(`Question: ${prompt}\nYour answer: `);

    if (userAnswer === answer) {
      console.log("Correct!");
      correctAnswers += 1;
    } else {
      console.log(`'${userAnswer}' is the wrong answer ;(. The correct answer was '${answer}'.`);
      console.log(`Let's try again, ${name}!`);
      return;
    }
  }

  console.log(`Congratulations, ${name}!`);
};

export { randomInt, generateNumbers };
