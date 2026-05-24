import { useGame } from '../context/GameContext';

export default function GameModeToggle() {
  const { state, dispatch } = useGame();

  return (
    <div className="game-mode-toggle">
      <button
        className={state.gameMode === 'pvp' ? 'active' : ''}
        onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'pvp' })}
      >
        Player vs Player
      </button>
      <button
        className={state.gameMode === 'pvsai' ? 'active' : ''}
        onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: 'pvsai' })}
      >
        Player vs Computer
      </button>
    </div>
  );
}
