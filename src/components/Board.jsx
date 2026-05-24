import { useGame } from '../context/GameContext';
import Square from './Square';
import { useEffect, useCallback } from 'react';

function getAIMove(board) {
  const empty = board.map((v, i) => v === null ? i : null).filter(v => v !== null);
  if (empty.length === 0) return null;
  return empty[Math.floor(Math.random() * empty.length)];
}

export default function Board() {
  const { state, dispatch } = useGame();
  const { board, winner, currentPlayer, gameMode } = state;

  const handleClick = useCallback((index) => {
    if (winner || board[index]) return;
    if (gameMode === 'pvsai' && currentPlayer === 'O') return;
    dispatch({ type: 'MAKE_MOVE', index });
  }, [winner, board, gameMode, currentPlayer, dispatch]);

  useEffect(() => {
    if (gameMode !== 'pvsai' || winner || currentPlayer !== 'O') return;
    const timer = setTimeout(() => {
      const move = getAIMove(board);
      if (move !== null) dispatch({ type: 'MAKE_MOVE', index: move });
    }, 400);
    return () => clearTimeout(timer);
  }, [gameMode, winner, currentPlayer, board, dispatch]);

  return (
    <div className="board">
      {board.map((value, i) => (
        <Square key={i} value={value} onClick={() => handleClick(i)} disabled={!!winner} />
      ))}
    </div>
  );
}
