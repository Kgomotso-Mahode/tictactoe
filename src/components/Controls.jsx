import { useGame } from '../context/GameContext';

export default function Controls() {
  const { state, dispatch } = useGame();

  return (
    <div className="controls">
      <button onClick={() => dispatch({ type: 'RESET' })}>Restart</button>
      <button
        onClick={() => dispatch({ type: 'UNDO' })}
        disabled={state.moveHistory.length === 0 || state.gameMode === 'pvsai'}
      >
        Undo
      </button>
    </div>
  );
}
