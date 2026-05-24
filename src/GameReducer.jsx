const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function checkWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(Boolean)) return 'draw';
  return null;
}

const initialBoard = Array(9).fill(null);

export const initialState = {
  board: [...initialBoard],
  currentPlayer: 'X',
  winner: null,
  moveHistory: [],
  scores: { X: 0, O: 0, draws: 0 },
  gameMode: 'pvp',
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'MAKE_MOVE': {
      if (state.winner || state.board[action.index]) return state;
      const newBoard = [...state.board];
      newBoard[action.index] = state.currentPlayer;
      const winner = checkWinner(newBoard);
      const nextPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
      const history = [...state.moveHistory, {
        board: [...state.board],
        currentPlayer: state.currentPlayer,
      }];
      let scores = state.scores;
      if (winner === 'X') scores = { ...scores, X: scores.X + 1 };
      else if (winner === 'O') scores = { ...scores, O: scores.O + 1 };
      else if (winner === 'draw') scores = { ...scores, draws: scores.draws + 1 };
      return {
        ...state,
        board: newBoard,
        currentPlayer: winner ? state.currentPlayer : nextPlayer,
        winner,
        moveHistory: history,
        scores,
      };
    }
    case 'RESET': {
      return {
        ...state,
        board: [...initialBoard],
        currentPlayer: 'X',
        winner: null,
        moveHistory: [],
      };
    }
    case 'UNDO': {
      if (state.moveHistory.length === 0 || state.gameMode === 'pvsai') return state;
      const last = state.moveHistory[state.moveHistory.length - 1];
      return {
        ...state,
        board: last.board,
        currentPlayer: last.currentPlayer,
        winner: null,
        moveHistory: state.moveHistory.slice(0, -1),
      };
    }
    case 'RESET_SCORES': {
      return { ...state, scores: { X: 0, O: 0, draws: 0 } };
    }
    case 'SET_GAME_MODE': {
      return {
        ...state,
        gameMode: action.mode,
        board: [...initialBoard],
        currentPlayer: 'X',
        winner: null,
        moveHistory: [],
      };
    }
    default:
      return state;
  }
}
