import { useGame } from '../context/GameContext';

export default function Scoreboard() {
  const { state, dispatch } = useGame();
  const { scores } = state;

  return (
    <div className="scoreboard">
      <div className="score"><span>X Wins</span><strong>{scores.X}</strong></div>
      <div className="score"><span>Draws</span><strong>{scores.draws}</strong></div>
      <div className="score"><span>O Wins</span><strong>{scores.O}</strong></div>
      <button className="reset-scores" onClick={() => dispatch({ type: 'RESET_SCORES' })}>
        Reset Scores
      </button>
    </div>
  );
}
