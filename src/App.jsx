import { GameProvider } from './context/GameContext';
import Board from './components/Board';
import StatusBar from './components/StatusBar';
import Controls from './components/Controls';
import Scoreboard from './components/Scoreboard';
import GameModeToggle from './components/GameModeToggle';
import './App.css';

function App() {
  return (
    <GameProvider>
      <div className="app">
        <h1>Tic Tac Toe</h1>
        <GameModeToggle />
        <Scoreboard />
        <StatusBar />
        <Board />
        <Controls />
      </div>
    </GameProvider>
  );
}

export default App;
