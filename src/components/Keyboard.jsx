export default function Keyboard({ keyboards, onClick, isGameOver }) {
  return (
    <section className="keyboard">
      <div className="key-row">
        {keyboards.map((key) => (
          <button
            key={key.letter}
            className={`key ${key.letterState} ${
              isGameOver ? "key--disabled" : ""
            }`}
            disabled={isGameOver || key.letterState !== "unused"}
            onClick={() => onClick(key.letter)}
          >
            {key.letter}
          </button>
        ))}
      </div>
    </section>
  );
}
