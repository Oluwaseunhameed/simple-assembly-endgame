import { useState } from 'react';
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";

import Header from './components/Header';
import Banner from './components/Banner';
import Keyboard from './components/Keyboard';
import TechBadges from './components/TechBadges';
import Word from './components/Word';
import { getRandomWord, hexToRGBA } from "./utils";
import { keyboards, TECHNOLOGIES, MAX_ATTEMPT } from "./assets/data.js";

export default function App() {
  const [keyboardState, setKeyboardState] = useState(keyboards);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongCount, setWrongCount] = useState(0);
  const [techState, setTechState] = useState(TECHNOLOGIES);
  const [wordToGuess, setWordToGuess] = useState(getRandomWord());
  const { width, height } = useWindowSize();


  const isWin = wordToGuess
    .toUpperCase()
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isLose = wrongCount >= MAX_ATTEMPT;

  console.log("Word to guess: ", wordToGuess);

  function handleClick(key) {
    if (
      guessedLetters.includes(key) ||
      isWin ||
      isLose ||
      wrongCount >= MAX_ATTEMPT
    )
      return;

    setGuessedLetters((prev) => [...prev, key]);

    const isCorrect = wordToGuess.toUpperCase().includes(key);

    setKeyboardState((prev) =>
      prev.map((k) =>
        k.letter === key
          ? { ...k, letterState: isCorrect ? "correct" : "wrong" }
          : k
      )
    );

    if (!isCorrect) {
      setWrongCount((prev) => {
        if (prev + 1 > MAX_ATTEMPT) return prev;
        return prev + 1;
      });

      setTechState((prev) =>
        prev.map((tech, index) =>
          index === wrongCount
            ? {
                ...tech,
                label: "💀",
                backgroundColor: hexToRGBA(tech.backgroundColor, 0.1),
              }
            : tech
        )
      );
    }
  }


  function startNewGame() {
    setWordToGuess(getRandomWord());
    setKeyboardState(keyboards);
    setGuessedLetters([]);
    setWrongCount(0);
    setTechState(TECHNOLOGIES);
  }



  return (
    <main className="game-container">
      {isWin && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={400}
        />
      )}

      <Header />
      <Banner isWin={isWin} isLose={isLose} wrongCount={wrongCount} />

      <TechBadges techBadges={techState} />

      <Word
        wordToGuess={wordToGuess}
        guessedLetters={guessedLetters}
        isLose={isLose}
      />

      <Keyboard
        keyboards={keyboardState}
        onClick={handleClick}
        isGameOver={isWin || isLose}
      />

      {(isWin || isLose) && (
        <button className="new-game" onClick={startNewGame}>
          New Game
        </button>
      )}
    </main>
  );
}