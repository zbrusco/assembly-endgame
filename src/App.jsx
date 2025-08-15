import React from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import { languages } from "../languages";
import { getRandomWord } from "../utils";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";

export default function Hangman() {
  // State variables
  const [currentWord, setCurrentWord] = React.useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = React.useState([]);

  // Derived values
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  ).length;
  const remGuessesCount = languages.length - wrongGuessCount - 1;
  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];

  // Static values
  const alphabet = "qwertyuiopasdfghjklzxcvbnm";
  const { width, height } = useWindowSize();

  function addGuessedLetter(letter) {
    setGuessedLetters((prev) =>
      prev.includes(letter) ? prev : [...prev, letter]
    );
  }

  const keyboardElements = [...alphabet].map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.split("").includes(letter);
    let className = "hangman-keyboard";

    if (isGuessed && isCorrect) {
      className = `${className} correct`;
    } else if (isGuessed && !isCorrect) {
      className = `${className} incorrect`;
    }

    return (
      <button
        className={className}
        key={letter}
        disabled={isGameOver}
        aria-label={`Letter ${letter}`}
        aria-disabled={guessedLetters.includes(letter)}
        onClick={() => addGuessedLetter(letter)}
      >
        {letter}
      </button>
    );
  });

  const letterElements = [...currentWord].map((letter, idx) => {
    const isGuessed = guessedLetters.includes(letter);
    const styles = !isGuessed && isGameOver ? { color: "#EC5D49" } : null;
    return (
      <span key={idx} className="hangman-letters">
        {isGuessed || isGameOver ? letter : ""}
      </span>
    );
  });

  const languageBadges = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount;
    const className = isLanguageLost ? "language-badge lost" : "language-badge";

    const styles = { backgroundColor: lang.backgroundColor, color: lang.color };
    return (
      <span key={lang.name} className={className} style={styles}>
        {lang.name}
      </span>
    );
  });

  function handleNewGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <main>
      {isGameWon && <Confetti width={width} height={height} />}
      <Header />
      <Banner
        isGameWon={isGameWon}
        isGameLost={isGameLost}
        isGameOver={isGameOver}
        wrongGuessCount={wrongGuessCount}
        languages={languages}
      />
      <section className="language-container">{languageBadges}</section>
      <section className="word-container">{letterElements}</section>
      {/* Screen reader section */}
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(lastGuessedLetter)
            ? `Correct! The letter ${lastGuessedLetter} is in the word.`
            : `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
          You have {remGuessesCount} attempts left.
        </p>
        <p>
          Current word is{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? letter : "blank."
            )
            .join(" ")}
        </p>
      </section>
      <section className="keyboard-container">{keyboardElements}</section>
      {isGameOver && (
        <button className="new-game" onClick={handleNewGame}>
          New Game
        </button>
      )}
    </main>
  );
}
