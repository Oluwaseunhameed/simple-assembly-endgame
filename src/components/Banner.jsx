import { farewellMessages } from "../assets/data";

export default function Banner({ isWin, isLose, wrongCount }) {
  let bannerClass = "banner";
  let title = "";
  let message = "";

  if (isWin) {
    bannerClass += " banner--win";
    title = "You win!";
    message = "Well done! 🎉";
  } else if (isLose) {
    bannerClass += " banner--lose";
    title = "Game Over!";
    message = "You lose! Better start learning Assembly 😭";
  } else if (wrongCount > 0) {
    bannerClass += " banner--farewell";
    title = farewellMessages[wrongCount - 1];
    message = "Another technology has fallen...";
  }

  if (!title) return null;

  return (
    <section className={bannerClass}>
      <h2>{title}</h2>
      {(isWin || isLose) && <p>{message}</p>}
    </section>
  );
}
