import { memo } from "react";
import { getFarewellText } from "../../utils";

function Banner(props) {
  let className = "banner";
  let title = "";
  let message = "";
  let styles = null;

  if (props.wrongGuessCount && !props.isGameOver) {
    className = `${className} banner-farewell-message`;
    const currentLanguage = props.languages[props.wrongGuessCount - 1];

    message = getFarewellText(currentLanguage.name);
    styles = {
      backgroundColor: currentLanguage.backgroundColor,
      color: currentLanguage.color,
    };
  } else if (props.isGameOver && props.isGameWon) {
    title = "You win!";
    message = "Well done! 🎉";
    styles = { backgroundColor: "#10A95B" };
  } else if (props.isGameOver && props.isGameLost) {
    title = "Game over!";
    message = "You lose! Better start learning Assembly 😭";
    styles = { backgroundColor: "#BA2A2A" };
  }
  return (
    <section
      aria-live="polite"
      role="status"
      className={className}
      style={styles}
    >
      <h2 className="banner-title">{title}</h2>
      <p className="banner-message">{message}</p>
    </section>
  );
}
export default memo(Banner, (prevProps, nextProps) => {
  return (
    prevProps.wrongGuessCount === nextProps.wrongGuessCount &&
    prevProps.isGameOver === nextProps.isGameOver
  );
});
