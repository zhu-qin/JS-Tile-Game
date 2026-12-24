import { Game } from "./src/game.tsx"
 import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root')!;

function App() {
  return (
    <div>
      
    </div>
 
  );
}

class Entry {
    game: Game;
    constructor(game: Game) {
        this.game = new Game(800, 800);
    }
}


let entry = new Entry()


createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
