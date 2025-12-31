export default function Word({ wordToGuess, guessedLetters, isLose }) {
  return (
    <section className="word">
      {wordToGuess.split("").map((letter, index) => {
        const upper = letter.toUpperCase();
        const isGuessed = guessedLetters.includes(upper);
        const shouldReveal = isLose && !isGuessed;

        return (
          <span
            key={index}
            className={`word-letter ${
              shouldReveal ? "word-letter--missed" : ""
            }`}
          >
            {isGuessed || shouldReveal ? upper : ""}
          </span>
        );
      })}
    </section>
  );
}
