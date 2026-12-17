import { Game } from "./src/game.tsx"
 import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root')!;

function App() {
  return (
    <div>
      <h1>Welcome to survivor game</h1>
      <button onClick={() => entry.game.start()}>Start Game</button>
      <button onClick={() => entry.game.stop()}>Stop Game</button>
    </div>
 
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

class Entry {
    game: Game;
    constructor(game: Game) {
        this.game = new Game(800, 600);
    }
}


let entry = new Entry()