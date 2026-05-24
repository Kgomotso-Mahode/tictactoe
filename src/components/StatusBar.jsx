import { useGame } from '../context/GameContext';

export default function StatusBar() {
  const { state } = useGame();
  const { winner, currentPlayer } = state;

  let text;
  if (winner === 'draw') {
    text = "Draw!";
  } else if (winner) {
    text = `Winner: ${winner}`;
  } else {
    text = `Next Player: ${currentPlayer}`;
  }

  return (
    <div className={`status-bar ${winner ? 'game-over' : ''}`}>
      {text}
    </div>
  );
}
